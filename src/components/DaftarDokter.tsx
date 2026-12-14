/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Calendar, BadgeCheck, AlertCircle, RefreshCw, Sparkles } from 'lucide-react';
import { Doctor, Specialization } from '../types';
import { formatRupiah, getIndonesianDayName } from '../lib/api';

interface DaftarDokterProps {
  doctors: Doctor[];
  specializations: Specialization[];
  selectedSpecialty: string | null;
  onSelectSpecialty: (slug: string | null) => void;
  onSelectDoctorForBooking: (doctorId: number) => void;
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
}

export default function DaftarDokter({
  doctors,
  specializations,
  selectedSpecialty,
  onSelectSpecialty,
  onSelectDoctorForBooking,
  isLoading,
  error,
  onRetry,
}: DaftarDokterProps) {
  // State untuk fitur pencarian nama dokter secara lokal
  const [searchTerm, setSearchTerm] = useState('');

  // Mendapatkan nama hari ini dalam bahasa Indonesia
  const todayIndo = getIndonesianDayName(new Date().toISOString().split('T')[0]);

  // Filter daftar dokter secara lokal berdasarkan nama yang diketik (filter spesialisasi diatur di parent)
  const filteredDoctors = doctors.filter((doc) =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Fungsi pembantu untuk mengambil inisial nama dokter (sebagai avatar fallback jika foto tidak ada)
  const getInitials = (fullName: string) => {
    const cleaned = fullName.replace(/^Dr\.\s+/i, '');
    const tokens = cleaned.split(' ');
    return tokens.length >= 2
      ? (tokens[0][0] + tokens[1][0]).toUpperCase()
      : (tokens[0]?.[0] ?? 'D').toUpperCase();
  };

  // Memeriksa apakah dokter memiliki jadwal praktik pada hari ini
  const isPracticingToday = (doctor: Doctor) =>
    doctor.schedules.some((s) => s.day_of_week === todayIndo);

  return (
    <section id="dokter" className="relative py-20 bg-slate-50">
      <div className="max-w-6xl w-[95%] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header / Judul bagian Daftar Dokter */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span
            id="dokter-tag"
            className="text-xs font-bold tracking-wider text-primary uppercase bg-secondary px-3.5 py-1.5 rounded-full"
          >
            Tenaga Medis
          </span>
          <h2
            id="dokter-title"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 font-display mt-4 mb-4"
          >
            Daftar Dokter Spesialis Kami
          </h2>
          <p id="dokter-subtitle" className="text-slate-600 font-sans">
            Lihat daftar lengkap dokter berpengalaman, cek biaya konsultasi, dan jadwalkan janji temu langsung hari ini.
          </p>
        </div>

        {/* Bar Pencarian & Filter Spesialisasi */}
        <div
          id="doctors-filter-bar"
          className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-4 mb-10"
        >
          {/* Input text search — lokal */}
          <div className="relative w-full md:flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              id="doctors-search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari nama dokter..."
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-primary/50 focus:bg-white rounded-2xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all"
            />
          </div>

          {/* Dropdown pilihan spesialisasi — berdasarkan API */}
          <div className="w-full md:w-64">
            <select
              id="doctors-specialization-dropdown"
              value={selectedSpecialty ?? ''}
              onChange={(e) => onSelectSpecialty(e.target.value || null)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-primary/50 focus:bg-white rounded-2xl text-sm text-slate-700 focus:outline-none transition-all"
            >
              <option value="">Semua Spesialisasi</option>
              {specializations.map((spec) => (
                <option key={spec.slug} value={spec.slug}>
                  {spec.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Spanduk Peringatan (Error / Offline) saat API gagal setelah seluruh retry */}
        {!isLoading && error && (
          <div
            id="api-unreachable-banner"
            className="mb-8 p-6 rounded-3xl bg-amber-50 border border-amber-100 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
          >
            <div className="flex gap-3">
              <AlertCircle className="h-6 w-6 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-amber-900 text-sm">Gagal menghubungkan ke server klinik</h4>
                <p className="text-xs text-amber-700 font-sans mt-1">
                  Data dokter tidak dapat dimuat saat ini. Silakan periksa koneksi internet Anda atau coba beberapa saat lagi.
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                id="btn-retry-api"
                onClick={onRetry}
                className="px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Coba Lagi</span>
              </button>
            </div>
          </div>
        )}

        {/* Animasi Pemuatan Data (Loading Skeletons) */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-white border border-slate-100 rounded-3xl p-6 h-80 flex flex-col justify-between animate-pulse"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-slate-100" />
                  <div className="space-y-2">
                    <div className="h-4 bg-slate-100 rounded w-24" />
                    <div className="h-3 bg-slate-100 rounded w-16" />
                  </div>
                </div>
                <div className="h-3 bg-slate-100 rounded w-full mt-4" />
                <div className="h-8 bg-slate-100 rounded-xl w-full mt-6" />
              </div>
            ))}
          </div>
        ) : error ? null : filteredDoctors.length === 0 ? (
          <div
            id="doctors-empty-state"
            className="p-16 text-center bg-white rounded-3xl border border-slate-100 shadow-sm"
          >
            <AlertCircle className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-800 font-display mb-1">Dokter tidak ditemukan</h3>
            <p className="text-sm text-slate-500 font-sans max-w-sm mx-auto mb-6">
              Tidak ada dokter yang cocok dengan kata kunci "{searchTerm}" atau spesialisasi terpilih.
            </p>
            {(searchTerm || selectedSpecialty) && (
              <button
                id="reset-all-filters-btn"
                onClick={() => {
                  setSearchTerm('');
                  onSelectSpecialty(null);
                }}
                className="px-5 py-2.5 bg-primary text-white font-bold rounded-xl text-sm transition hover:bg-primary-dark cursor-pointer"
              >
                Reset Filter Pencarian
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Grid Daftar Dokter */}
            {filteredDoctors.map((doc, index) => {
              const activeToday = isPracticingToday(doc);
              const categoryName = doc.category?.name ?? null;

              return (
                <motion.div
                  key={doc.id}
                  id={`doctor-card-${doc.id}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="bg-white border border-slate-100 hover:border-primary/20 rounded-3xl p-6 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div>
                    {/* Bagian detail profil (Foto, Nama, Kategori) */}
                    <div className="flex items-center gap-4 mb-5">
                      <div className="relative">
                        {doc.photo ? (
                          <img
                            src={doc.photo}
                            alt={doc.name}
                            referrerPolicy="no-referrer"
                            className="w-16 h-16 rounded-full object-cover border border-slate-200"
                            onError={(e) => {
                              (e.target as HTMLElement).style.display = 'none';
                              const parent = (e.target as HTMLElement).parentElement;
                              parent?.querySelector('.photo-fallback')?.classList.remove('hidden');
                            }}
                          />
                        ) : null}

                        <div
                          className={`photo-fallback w-16 h-16 rounded-full flex items-center justify-center font-display font-extrabold text-lg border-2 border-white shadow-sm ${
                            activeToday
                              ? 'bg-gradient-to-tr from-primary to-primary-light text-white'
                              : 'bg-slate-200 text-slate-600'
                          } ${doc.photo ? 'hidden' : ''}`}
                        >
                          {getInitials(doc.name)}
                        </div>

                        {activeToday && (
                          <span
                            className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center"
                            title="Praktik Hari Ini"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-white" />
                          </span>
                        )}
                      </div>

                      <div>
                        {categoryName && (
                          <span className="text-[10px] font-bold tracking-wider uppercase text-primary bg-secondary/40 px-2.5 py-0.5 rounded-full inline-block mb-1">
                            {categoryName}
                          </span>
                        )}
                        <h3 className="font-extrabold text-slate-950 font-display text-sm leading-tight">
                          {doc.name}
                        </h3>
                      </div>
                    </div>

                    {/* Info Biaya Konsultasi dan Status Praktik Hari Ini */}
                    <div className="space-y-3 pt-3 border-t border-slate-100 text-xs text-slate-600 font-sans">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500">Biaya Konsultasi</span>
                        <span className="font-mono font-bold text-slate-900">
                          {formatRupiah(doc.consultation_fee)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500">Status Hari Ini</span>
                        {activeToday ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-primary px-2.5 py-0.5 rounded-full bg-secondary">
                            <BadgeCheck className="h-3 w-3" />
                            Praktik Hari Ini
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 px-2.5 py-0.5 rounded-full bg-slate-50 border border-slate-100">
                            Tidak Praktik
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Daftar Hari & Jam Praktik */}
                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <h4 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">
                        Hari & Jam Praktik
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {doc.schedules.length === 0 ? (
                          <span className="text-[10px] text-slate-400">Jadwal belum dikonfigurasi</span>
                        ) : (
                          doc.schedules.map((sched, sIdx) => (
                            <span
                              key={sIdx}
                              className={`text-[10px] px-2 py-0.5 rounded-md font-medium font-sans ${
                                sched.day_of_week === todayIndo
                                  ? 'bg-primary text-white font-bold'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                              title={`${sched.day_of_week}: ${sched.start_time} - ${sched.end_time}`}
                            >
                              {sched.day_of_week}
                            </span>
                          ))
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    {/* Tombol Lanjut Booking */}
                    <button
                      id={`booking-btn-doctor-${doc.id}`}
                      onClick={() => onSelectDoctorForBooking(doc.id)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-xs font-bold text-white bg-primary hover:bg-primary-dark shadow-md shadow-primary/10 transition cursor-pointer"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Booking Dokter ini</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
