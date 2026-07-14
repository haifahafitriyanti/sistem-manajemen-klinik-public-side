/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';

// KONSTANTA LOKASI - Ubah alamat, kontak, dan jam operasional Klinik HAE di bawah ini
export const CLINIC_ADDRESS_NAME = "Jl. Perintis Kemerdekaan No.100 C, Jati";
export const CLINIC_ADDRESS_DETAIL = "Kec. Padang Tim., Kota Padang, Sumatera Barat 25171";
export const CLINIC_PHONE_NUMBER = "(021) 7888-9000";
export const CLINIC_EMAIL = "info@klinikhae.com";

export const OPERATING_HOURS = [
  { dayRange: 'Senin – Jumat', schedule: '08:00 – 21:00 WIB', status: 'Sesi Lengkap' },
  { dayRange: 'Sabtu', schedule: '08:00 – 17:00 WIB', status: 'Sesi Terbatas' },
  { dayRange: 'Minggu & Hari Libur', schedule: '09:00 – 13:00 WIB', status: 'Hanya IGD & Apotek' },
];

export default function Lokasi() {
  return (
    // Komponen Utama Lokasi & Kontak
    <section id="lokasi" className="relative py-20 bg-slate-50">
      <div className="max-w-6xl w-[95%] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header / Judul Bagian Lokasi */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span
            id="lokasi-tag"
            className="text-xs font-bold tracking-wider text-primary uppercase bg-secondary px-3.5 py-1.5 rounded-full"
          >
            Lokasi & Jadwal
          </span>
          <h2
            id="lokasi-title"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 font-display mt-4 mb-4"
          >
            Hubungi Kami & Temukan Lokasi Klinik
          </h2>
          <p id="lokasi-subtitle" className="text-slate-600 font-sans">
            Klinik HAE bertempat di lokasi strategis pusat kota, nyaman bagi akses kendaraan umum maupun pribadi.
          </p>
        </div>

        {/* Tata Letak Konten (Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Kartu 1: Peta Lokasi (Iframe Google Maps) dan Alamat Lengkap */}
          <motion.div
            id="maps-card-container"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white rounded-3xl p-4 border border-slate-100 shadow-md flex flex-col justify-between"
          >
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:flex-1 rounded-2xl overflow-hidden border border-slate-100 mb-4 bg-slate-100">
              {/* Iframe Google Maps (menggunakan mode pencarian / query gratis tanpa API Key) */}
              <iframe
                title="Google Maps Lokasi Klinik HAE"
                src="https://maps.google.com/maps?q=-0.9399332669046374,100.36638570900033&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                id="google-maps-iframe"
              />
            </div>
            <div className="px-2 py-1 flex items-start gap-3">
              <div className="p-2.5 bg-secondary text-primary rounded-xl shrink-0">
                <MapPin className="h-5 w-5" id="maps-pin-icon" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm font-display">Alamat Lengkap Utama</h4>
                <p className="text-xs text-slate-500 font-sans mt-0.5 leading-relaxed">
                  {CLINIC_ADDRESS_NAME}, {CLINIC_ADDRESS_DETAIL}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Kartu 2: Jam Operasional & Informasi Kontak Langsung */}
          <motion.div
            id="hours-card-container"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6"
          >
            {/* Kotak Tabel Jam Operasional */}
            <div className="bg-white border border-slate-100 shadow-md rounded-3xl p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <div className="p-2 bg-secondary text-primary rounded-xl">
                    <Clock className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 font-display">Jam Operasional Klinik</h3>
                </div>

                <div className="space-y-4" id="hours-table-rows">
                  {OPERATING_HOURS.map((hours, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center pb-3 border-b border-slate-100 last:border-0 last:pb-0 font-sans"
                    >
                      <div>
                        <span className="font-bold text-sm text-slate-800 block">
                          {hours.dayRange}
                        </span>
                        <span className="text-[11px] text-slate-400 font-normal">
                          {hours.status}
                        </span>
                      </div>
                      <span className="text-xs font-bold font-mono text-primary bg-secondary/40 px-3 py-1 rounded-lg">
                        {hours.schedule}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Segel Pernyataan / Jaminan Layanan Klinik */}
              <div className="mt-8 p-4 bg-secondary/20 rounded-2xl border border-primary/5 flex gap-3 text-xs leading-relaxed text-slate-600">
                <ShieldCheck className="h-5 w-5 inline-block shrink-0 text-primary" />
                <span>Seluruh poli klinik kami mengutamakan higiene berkala, asuransi rujukan JKN, & reservasi digital tepat waktu.</span>
              </div>
            </div>

            {/* Baris Kartu Kontak Langsung (Telepon & Email) yang Disusun Berdampingan */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="contact-info-grid">
              
              {/* Phone card */}
              <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-5 flex items-center gap-3">
                <div className="p-3 bg-secondary text-primary rounded-xl shrink-0">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider font-mono">Hubungi CS</span>
                  <span className="text-xs font-extrabold text-slate-900 font-mono tracking-tight" id="lokasi-phone-elem">{CLINIC_PHONE_NUMBER}</span>
                </div>
              </div>

              {/* Email Card */}
              <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-5 flex items-center gap-3">
                <div className="p-3 bg-secondary text-primary rounded-xl shrink-0">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider font-mono">Kirim Surel</span>
                  <span className="text-xs font-extrabold text-slate-900 font-mono tracking-tight" id="lokasi-email-elem">{CLINIC_EMAIL}</span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
