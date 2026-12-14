/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  User, Phone, Mail, MessageSquare,
  CheckCircle2, AlertCircle, Loader2, Clock,
  Printer, RotateCcw, Sparkles,
} from 'lucide-react';
import { Doctor, Slot, AppointmentSuccessResponse } from '../types';
import { ApiClient, ApiError, formatRupiah } from '../lib/api';

interface BookingFormProps {
  doctors: Doctor[];
  selectedDoctorId: number | null;
  onSelectDoctor: (doctorId: number | null) => void;
  onBookingSuccess: () => void;
}

export default function BookingForm({
  doctors,
  selectedDoctorId,
  onSelectDoctor,
  onBookingSuccess,
}: BookingFormProps) {
  // State untuk data tanggal dan slot waktu
  const [selectedDate, setSelectedDate] = useState('');
  const [slots, setSlots] = useState<Slot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [isFetchingSlots, setIsFetchingSlots] = useState(false);
  const [slotsError, setSlotsError] = useState<string | null>(null);

  // State untuk input formulir data pasien
  const [patientName, setPatientName] = useState('');
  const [insuranceType, setInsuranceType] = useState('umum');
  const [patientId, setPatientId] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [complaint, setComplaint] = useState('');

  // State status submit dan respon berhasil/gagal
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [successBooking, setSuccessBooking] = useState<AppointmentSuccessResponse | null>(null);

  // Mendapatkan string tanggal hari ini (format YYYY-MM-DD) sebagai batas minimum kalender
  const todayStr = React.useMemo(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }, []);

  // Menarik (fetch) slot jadwal ketika ID dokter atau tanggal dipilih/berubah
  useEffect(() => {
    if (!selectedDoctorId || !selectedDate) {
      setSlots([]); setSelectedSlot(null); setSlotsError(null); setIsFetchingSlots(false); return;
    }
    const controller = new AbortController();
    const fetchSlots = async () => {
      setIsFetchingSlots(true); setSlotsError(null); setSelectedSlot(null);
      try {
        const res = await ApiClient.getSlots(selectedDoctorId, selectedDate, controller.signal);
        if (controller.signal.aborted) return;
        setSlots(res.slots ?? []);
      } catch (err: unknown) {
        const e = err as ApiError;
        if (e.isAborted || controller.signal.aborted) return;
        setSlotsError(
          e.status === 404
            ? (e.message ?? 'Dokter tidak praktik pada hari ini')
            : 'Terjadi kesalahan koneksi saat mengambil slot jadwal.'
        );
        setSlots([]);
      } finally {
        if (!controller.signal.aborted) {
          setIsFetchingSlots(false);
        }
      }
    };
    fetchSlots();
    return () => controller.abort();
  }, [selectedDoctorId, selectedDate]);

  // Meng-handle pemilihan slot waktu (jam)
  const handleSlotClick = (t: string) => {
    setSelectedSlot(t);
    setFieldErrors((p) => { const c = { ...p }; delete c.preferred_time; return c; });
  };

  // Validasi format Nomor Telepon & Email
  const validatePhone = (n: string) => /^(08|\+628|628)[0-9]{8,11}$/.test(n.trim());
  const validateEmail = (e: string) => e === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());

  // Menangani submit (pengiriman) form pendaftaran
  const handleBookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGlobalError(null); setFieldErrors({});

    if (!selectedDoctorId) { setFieldErrors(p => ({ ...p, doctor_id: ['Silakan pilih dokter spesialis'] })); return; }
    if (!selectedDate) { setFieldErrors(p => ({ ...p, preferred_date: ['Silakan tentukan tanggal janji temu'] })); return; }
    if (!selectedSlot) { setFieldErrors(p => ({ ...p, preferred_time: ['Silakan pilih salah satu slot waktu yang tersedia'] })); return; }
    if (!patientName.trim()) { setFieldErrors(p => ({ ...p, patient_name: ['Nama pasien wajib diisi'] })); return; }
    if (!phone.trim()) { setFieldErrors(p => ({ ...p, phone: ['Nomor telepon wajib diisi'] })); return; }
    if (!validatePhone(phone)) { setFieldErrors(p => ({ ...p, phone: ['Format nomor telepon tidak valid. Gunakan format Indonesia seperti 08123456789.'] })); return; }
    if (!validateEmail(email)) { setFieldErrors(p => ({ ...p, email: ['Format email tidak valid'] })); return; }

    setIsSubmitting(true);
    try {
      const payload = {
        doctor_id: selectedDoctorId,
        patient_name: patientName.trim(),
        insurance_type: insuranceType,
        ...(patientId.trim() ? { patient_id: patientId.trim() } : {}),
        phone: phone.trim(),
        ...(email.trim() ? { email: email.trim() } : {}),
        preferred_date: selectedDate,
        preferred_time: selectedSlot,
        ...(complaint.trim() ? { complaint: complaint.trim() } : {}),
      };
      const response = await ApiClient.createAppointment(payload);
      setSuccessBooking(response);
      onBookingSuccess();
    } catch (err: unknown) {
      const e = err as { status?: number; message?: string; errors?: Record<string, string[]> };
      if (e.status === 409) {
        setGlobalError(e.message ?? 'Slot ini baru saja diambil pasien lain, silakan pilih slot lain');
        if (selectedDoctorId && selectedDate) {
          setIsFetchingSlots(true);
          try { const r = await ApiClient.getSlots(selectedDoctorId, selectedDate); setSlots(r.slots ?? []); } catch (_) { }
          setIsFetchingSlots(false); setSelectedSlot(null);
        }
      } else if (e.status === 422) {
        setFieldErrors(e.errors ?? {});
        setGlobalError(e.message ?? 'Terdapat beberapa isian formulir yang belum sesuai.');
      } else if (e.status === 429) {
        setGlobalError('Koneksi terlalu padat (Rate limited). Sistem dibatasi 5 request per menit. Silakan tunggu sebentar dan coba lagi.');
      } else {
        setGlobalError('Gagal memproses janji temu. Silakan periksa koneksi Anda dan coba lagi.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Fungsi reset form jika ingin memesan ulang
  const handleResetForm = () => {
    setSelectedDate(''); setSlots([]); setSelectedSlot(null); setSlotsError(null);
    setPatientName(''); setInsuranceType('umum'); setPatientId(''); setPhone(''); setEmail(''); setComplaint('');
    setFieldErrors({}); setGlobalError(null); setSuccessBooking(null); onSelectDoctor(null);
  };

  // ── Derived (Mendapatkan data spesifik dari state) ───────────────────────────────────────────────────────────────
  const selectedDoctor = doctors.find((d) => d.id === selectedDoctorId) ?? null;

  // ── Fungsi Helper ───────────────────────────────────────────────────────────────
  const fieldError = (key: string) => fieldErrors[key]?.[0] ?? null;

  // ── Tampilan Resi (Masa setelah booking berhasil) ────────────────────────────────────────────────────────
  if (successBooking) {
    return (
      <section id="booking" className="relative py-20 bg-white print:p-0 print:m-0 print:bg-transparent">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 print:max-w-none print:p-0 print:m-0">
          <motion.div
            id="booking-receipt-card"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white border border-slate-200 shadow-md mx-auto w-full max-w-sm rounded p-10 flex flex-col items-center text-center text-slate-900 print:shadow-none print:border-none print:p-0 print:max-w-none"
          >
            <h2 className="text-2xl font-medium mb-1">Klinik HAE</h2>
            <p className="text-base mb-8">Jl. Perintis Kemerdekaan , Kota Padang</p>

            <p className="text-base mb-2">{successBooking.patient_name}</p>
            <p className="text-base mb-10">{successBooking.date.split('-').reverse().join('-')}</p>

            <p className="text-lg mb-4 font-mono">{successBooking.doctor.name}</p>
            <p id="receipt-queue-number" className="text-7xl font-bold font-mono mb-16 text-black">
              {successBooking.queue_number}
            </p>

            <p className="text-lg mb-1">Terima Kasih</p>
            <p className="text-sm mb-12">By Klinik HAE</p>

            <div className="flex gap-3 w-full pt-4 border-t border-slate-100 print:hidden">
              <button
                id="receipt-print-btn"
                onClick={() => window.print()}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                <span>Cetak</span>
              </button>
              <button
                id="receipt-new-booking-btn"
                onClick={handleResetForm}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-primary hover:bg-primary-dark text-white font-bold text-sm transition shadow-md shadow-primary/10 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Selesai</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  // ── Formulir Utama (Belum disubmit) ─────────────────────────────────────────────────────────────
  return (
    <section id="booking" className="relative py-20 bg-white print:hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">

        {/* Header Bagian Booking */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span
            id="booking-tag"
            className="text-xs font-bold tracking-wider text-primary uppercase bg-secondary px-3.5 py-1.5 rounded-full"
          >
            Reservasi Antrian
          </span>
          <h2
            id="booking-title"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 font-display mt-4 mb-4"
          >
            Booking Janji Temu Online
          </h2>
          <p id="booking-subtitle" className="text-slate-600 font-sans">
            Isi formulir di bawah untuk mendaftarkan diri ke antrian dokter pilihan Anda.
          </p>
        </div>

        <form
          id="booking-form"
          onSubmit={handleBookSubmit}
          className="bg-white border border-slate-100 rounded-3xl shadow-lg p-6 sm:p-10 space-y-8"
          noValidate
        >
          {/* Pesan Error Global (Misalnya: Error koneksi atau konflik data) */}
          <AnimatePresence>
            {globalError && (
              <motion.div
                id="booking-global-error"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex gap-3 p-4 bg-rose-50 border border-rose-200 rounded-2xl text-sm text-rose-700"
              >
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                <span>{globalError}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Langkah A: Memilih Dokter ─────────────────────────────────────────── */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-[10px] font-extrabold">A</span>
              Pilih Dokter Spesialis
            </h3>
            <select
              id="booking-doctor-select"
              value={selectedDoctorId ?? ''}
              onChange={(e) => {
                const val = e.target.value ? Number(e.target.value) : null;
                onSelectDoctor(val);
                setFieldErrors((p) => { const c = { ...p }; delete c.doctor_id; return c; });
              }}
              className={`w-full px-4 py-3 bg-slate-50 border rounded-2xl text-sm text-slate-700 focus:outline-none focus:bg-white transition-all ${fieldError('doctor_id') ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 focus:border-primary/50'
                }`}
            >
              <option value="">— Pilih dokter —</option>
              {doctors.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.name}{doc.category?.name ? ` · ${doc.category.name}` : ''}
                </option>
              ))}
            </select>
            {fieldError('doctor_id') && (
              <p className="text-xs text-rose-500 flex items-center gap-1 mt-1">
                <AlertCircle className="h-3.5 w-3.5" />{fieldError('doctor_id')}
              </p>
            )}
            {selectedDoctor && (
              <div className="flex items-center justify-between text-xs text-slate-500 bg-secondary/20 rounded-xl px-4 py-2.5">
                <span className="font-semibold text-slate-700">{selectedDoctor.name}</span>
                <span className="font-mono text-primary">{formatRupiah(selectedDoctor.consultation_fee)}</span>
              </div>
            )}
          </div>

          {/* ── Langkah B: Memilih Tanggal ──────────────────────────────────────────── */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-[10px] font-extrabold">B</span>
              Pilih Tanggal Kunjungan
            </h3>
            <input
              type="date"
              id="booking-date-input"
              min={todayStr}
              value={selectedDate}
              onChange={(e) => {
                setSelectedDate(e.target.value);
                setFieldErrors((p) => { const c = { ...p }; delete c.preferred_date; return c; });
              }}
              className={`w-full px-4 py-3 bg-slate-50 border rounded-2xl text-sm text-slate-700 focus:outline-none focus:bg-white transition-all ${fieldError('preferred_date') ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 focus:border-primary/50'
                }`}
            />
            {fieldError('preferred_date') && (
              <p className="text-xs text-rose-500 flex items-center gap-1 mt-1">
                <AlertCircle className="h-3.5 w-3.5" />{fieldError('preferred_date')}
              </p>
            )}
          </div>

          {/* ── Langkah C: Memilih Slot Jadwal ──────────────────────────────────────────── */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-[10px] font-extrabold">C</span>
              Pilih Slot Waktu
            </h3>

            {!selectedDoctorId || !selectedDate ? (
              <p className="text-xs text-slate-400 italic">Pilih dokter dan tanggal terlebih dahulu.</p>
            ) : isFetchingSlots ? (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                <span>Memuat slot jadwal…</span>
              </div>
            ) : slotsError ? (
              <div className="flex gap-2 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-700">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{slotsError}</span>
              </div>
            ) : slots.length === 0 ? (
              <p className="text-xs text-slate-400">Tidak ada slot tersedia untuk tanggal ini.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {slots.map((slot) => (
                  <button
                    key={slot.time}
                    type="button"
                    id={`slot-btn-${slot.time}`}
                    disabled={!slot.available}
                    onClick={() => handleSlotClick(slot.time)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold font-mono transition-all ${!slot.available
                      ? 'bg-slate-100 text-slate-300 cursor-not-allowed line-through'
                      : selectedSlot === slot.time
                        ? 'bg-primary text-white shadow-md shadow-primary/20'
                        : 'bg-slate-50 text-slate-700 border border-slate-200 hover:border-primary/40 hover:bg-secondary/20 cursor-pointer'
                      }`}
                  >
                    <Clock className="h-3 w-3" />
                    {slot.time}
                  </button>
                ))}
              </div>
            )}
            {fieldError('preferred_time') && (
              <p className="text-xs text-rose-500 flex items-center gap-1 mt-1">
                <AlertCircle className="h-3.5 w-3.5" />{fieldError('preferred_time')}
              </p>
            )}
          </div>

          {/* ── Langkah D: Data Identitas Pasien ──────────────────────────────────── */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-[10px] font-extrabold">D</span>
              Data Pasien
            </h3>

            {/* Patient name */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="booking-patient-name" className="text-xs font-bold text-slate-700">
                Nama Lengkap Pasien <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  id="booking-patient-name"
                  value={patientName}
                  onChange={(e) => {
                    setPatientName(e.target.value);
                    setFieldErrors((p) => { const c = { ...p }; delete c.patient_name; return c; });
                  }}
                  placeholder="Nama sesuai KTP"
                  className={`w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-2xl text-sm focus:outline-none focus:bg-white transition-all ${fieldError('patient_name') ? 'border-rose-400' : 'border-slate-200 focus:border-primary/50'
                    }`}
                />
              </div>
              {fieldError('patient_name') && (
                <p className="text-xs text-rose-500 flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5" />{fieldError('patient_name')}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Phone */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="booking-phone" className="text-xs font-bold text-slate-700">
                  Nomor Telepon <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="tel"
                    id="booking-phone"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setFieldErrors((p) => { const c = { ...p }; delete c.phone; return c; });
                    }}
                    placeholder="08123456789"
                    className={`w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-2xl text-sm focus:outline-none focus:bg-white transition-all ${fieldError('phone') ? 'border-rose-400' : 'border-slate-200 focus:border-primary/50'
                      }`}
                  />
                </div>
                {fieldError('phone') && (
                  <p className="text-xs text-rose-500 flex items-center gap-1">
                    <AlertCircle className="h-3.5 w-3.5" />{fieldError('phone')}
                  </p>
                )}
              </div>

              {/* Patient ID (optional) */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="booking-patient-id" className="text-xs font-bold text-slate-700">
                  No. Identitas (KTP/BPJS) <span className="text-slate-400 font-normal">opsional</span>
                </label>
                <input
                  type="text"
                  id="booking-patient-id"
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                  placeholder="Nomor KTP atau kartu BPJS"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-primary/50 rounded-2xl text-sm focus:outline-none focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Asuransi Tipe */}
            <div className="flex flex-col gap-1.5">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-[10px] font-extrabold">A</span>
              Jenis Asuransi 
            </h3>
              <label htmlFor="booking-insurance-type" className="text-xs font-bold text-slate-700">
                Jenis Asuransi <span className="text-rose-500">*</span>
              </label>
              <select
                id="booking-insurance-type"
                value={insuranceType}
                onChange={(e) => setInsuranceType(e.target.value)}
                className={`w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-primary/50 rounded-2xl text-sm focus:outline-none focus:bg-white transition-all appearance-none cursor-pointer`}
              >
                <option value="">— Pilih Auransi —</option>
                <option value="umum">Umum</option>
                <option value="bpjs">VIP</option>
                <option value="asuransi_lain">VVIP</option>
              </select>
            </div>

            {/* Email (optional) */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="booking-email" className="text-xs font-bold text-slate-700">
                Email <span className="text-slate-400 font-normal">opsional</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  id="booking-email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setFieldErrors((p) => { const c = { ...p }; delete c.email; return c; });
                  }}
                  placeholder="contoh@email.com"
                  className={`w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-2xl text-sm focus:outline-none focus:bg-white transition-all ${fieldError('email') ? 'border-rose-400' : 'border-slate-200 focus:border-primary/50'
                    }`}
                />
              </div>
              {fieldError('email') && (
                <p className="text-xs text-rose-500 flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5" />{fieldError('email')}
                </p>
              )}
            </div>

            {/* Complaint (optional) */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="booking-complaint" className="text-xs font-bold text-slate-700">
                Keluhan Singkat <span className="text-slate-400 font-normal">opsional</span>
              </label>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                <textarea
                  id="booking-complaint"
                  value={complaint}
                  onChange={(e) => setComplaint(e.target.value)}
                  placeholder="Deskripsikan keluhan Anda secara singkat..."
                  rows={3}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-primary/50 rounded-2xl text-sm focus:outline-none focus:bg-white transition-all resize-none"
                />
              </div>
            </div>
          </div>

          {/* ── Tombol Konfirmasi / Submit Formulir ───────────────────────────────────────────────── */}
          <button
            type="submit"
            id="booking-submit-btn"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-primary hover:bg-primary-dark text-white font-bold text-sm transition shadow-lg shadow-primary/20 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Memproses Booking…</span>
              </>
            ) : (
              <>
                {/* <Sparkles className="h-5 w-5" /> */}
                <span>Konfirmasi &amp; Booking Sekarang</span>
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
