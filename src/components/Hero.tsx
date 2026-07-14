/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, ArrowRight, ShieldCheck, Activity, Stethoscope } from 'lucide-react';

interface HeroProps {
  onCtaClick: (sectionId: string) => void;
}

export default function Hero({ onCtaClick }: HeroProps) {
  return (
    // Bagian Hero section dengan gradien background dan tinggi minimal
    <section
      id="hero"
      className="relative min-h-[90vh] pt-32 pb-20 flex items-center overflow-hidden bg-gradient-to-br from-white via-secondary-light/35 to-white"
    >
      {/* Elemen Dekoratif Latar Belakang (Blobs) */}
      <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] rounded-full bg-secondary/30 blur-3xl -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[350px] h-[350px] rounded-full bg-primary/5 blur-3xl -z-10" />

      <div className="max-w-6xl w-[95%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Kolom Konten Utama (Teks) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
            {/* Lencana (Badge) Lisensi Klinik */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 self-center lg:self-start px-3.5 py-1.5 rounded-full bg-secondary text-primary font-semibold text-xs tracking-wide uppercase mb-6"
              id="hero-badge"
            >
              <ShieldCheck className="h-4 w-4" id="hero-badge-icon" />
              <span>Klinik Berlisensi & Tepercaya</span>
            </motion.div>

            {/* Judul Utama (Headline) */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              id="hero-headline"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] text-slate-950 font-display mb-6 tracking-tight"
            >
              Kesehatan Anda, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">
                Prioritas Kami.
              </span>
            </motion.h1>

            {/* Deskripsi Singkat (Subtitle) */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              id="hero-subtitle"
              className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 font-sans font-light leading-relaxed mb-8"
            >
              Selamat datang di Klinik HAE. Kami menghadirkan kemudahan pendaftaran antrian online, konsultasi dokter berpengalaman, dan penjadwalan janji temu tanpa perlu mengantre lama di lokasi.
            </motion.p>

            {/* Tombol Panggilan Bertindak (Call to Actions) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              id="hero-actions-container"
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10"
            >
              <button
                id="hero-cta-booking"
                onClick={() => onCtaClick('booking')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-primary text-white font-semibold text-base transition-all hover:bg-primary-dark shadow-lg shadow-primary/20 hover:translate-y-[-2px] tracking-wide cursor-pointer"
              >
                <Calendar className="h-5 w-5" id="hero-btn-icon-book" />
                <span>Booking Sekarang</span>
                <ArrowRight className="h-4 w-4 ml-1" id="hero-arrow-icon" />
              </button>

              <button
                id="hero-cta-doctors"
                onClick={() => onCtaClick('dokter')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white text-slate-700 hover:text-primary font-semibold text-base border border-slate-200 hover:border-primary/30 shadow-sm transition-all hover:translate-y-[-2px] cursor-pointer"
              >
                <span>Lihat Dokter Spesialis</span>
              </button>
            </motion.div>

            {/* Indikator Kepercayaan Berukuran Kecil (Micro proof info) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              id="hero-trust-indicators"
              className="flex items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 font-medium"
            >
              <div className="flex items-center gap-1.5" id="hero-trust-item-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Open at 09:00-17:00</span>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
              <div className="flex items-center gap-1.5" id="hero-trust-item-2">
                <span>Senin-Sabtu</span>
              </div>
            </motion.div>
          </div>

          {/* Kolom Ilustrasi / Grafis (Tampil di kanan pada Desktop) */}
          <div className="lg:col-span-5 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              id="hero-graphics-wrapper"
              className="relative w-full max-w-[420px] aspect-[4/5] bg-gradient-to-br from-primary-light/5 via-secondary/25 to-white rounded-3xl border border-primary/10 shadow-xl p-6 flex flex-col justify-between"
            >
              {/* Kotak Info Status Antrian Abstrak */}
              <div className="flex items-center gap-3 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-slate-100 shadow-sm">
                <div className="p-3 bg-secondary rounded-xl text-primary">
                  <Activity className="h-5 w-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">Status Antrian Utama</h4>
                  <p className="text-xs text-emerald-500 font-medium">Berjalan lancar & tertib</p>
                </div>
              </div>

              {/* Latar Belakang Potret Abstrak Sentral */}
              <div id="doctor-portrait-placeholder" className="my-6 relative flex-1 flex items-center justify-center">
                <svg viewBox="0 0 200 200" className="w-48 h-48 text-primary/10 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <path fill="currentColor" d="M40.1,-68.1C51.6,-61.1,60.5,-49.9,67.7,-37.2C75,-24.5,80.7,-10.2,79.9,3.7C79,17.5,71.7,31,62.3,41.9C52.9,52.8,41.3,61.1,28.3,66.8C15.3,72.5,0.9,75.7,-13.6,73.5C-28.1,71.2,-42.7,63.6,-53.9,52.7C-65.1,41.7,-72.9,27.5,-76.4,12.1C-79.8,-3.3,-79,-19.9,-72.4,-33.4C-65.8,-47,-53.5,-57.4,-40,-63.7C-26.4,-70,-13.2,-72.3,0.3,-72.9C13.8,-73.4,28.5,-75.1,40.1,-68.1Z" />
                </svg>
                <div className="relative z-10 w-36 h-36 rounded-full bg-gradient-to-tr from-primary to-primary-light shadow-lg flex items-center justify-center text-white border-4 border-white">
                  <div className="p-4 bg-white/25 rounded-3xl backdrop-blur-sm border border-white/25 shadow-inner">
                    <Stethoscope className="h-12 w-12 text-white animate-pulse" id="hero-central-logo-badge" />
                  </div>
                </div>
              </div>

              {/* Overlay Kartu Estimasi Waktu */}
              <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-slate-100 shadow-md">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-mono font-bold text-slate-400 uppercase">Estimasi Waktu</span>
                  <span className="text-xs font-bold text-primary px-2 py-0.5 bg-secondary rounded">Klinik HAE</span>
                </div>
                <div className="flex items-baseline gap-1" id="hero-metric-callout">
                  <span className="text-3xl font-extrabold text-slate-950 font-display">15</span>
                  <span className="text-sm font-semibold text-slate-500">menit / pasien</span>
                </div>
                <div className="mt-2 text-[11px] text-slate-500 flex items-center gap-1">
                  <Users className="h-3 w-3 text-primary-light" />
                  <span>Sistem Antrian Terintegrasi & Transparan</span>
                </div>
              </div>

              {/* Elemen Mengambang Kecil (Partikel Info Antrian) */}
              <div className="absolute top-1/3 -left-6 bg-white p-3 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-xs font-bold text-slate-800">Antrian: 09</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
