/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { UserCheck, CalendarDays, ClipboardCheck, ClipboardList } from 'lucide-react';

export default function HowItWorks() {
  // Data langkah-langkah alur booking antrian
  const steps = [
    {
      num: '01',
      title: 'Cari Dokter',
      description: 'Temukan dokter spesialis yang sesuai dengan keluhan kesehatan Anda.',
      icon: UserCheck,
    },
    {
      num: '02',
      title: 'Pilih Jadwal',
      description: 'Pilih tanggal praktik dan slot waktu tersisa yang masih tersedia.',
      icon: CalendarDays,
    },
    {
      num: '03',
      title: 'Isi Data Pasien',
      description: 'Lengkapi formulir identitas pasien, nomor telepon, dan keluhan singkat.',
      icon: ClipboardList,
    },
    {
      num: '04',
      title: 'Konfirmasi Antrian',
      description: 'Dapatkan nomor antrian Anda secara instan dan bawa saat kunjungan.',
      icon: ClipboardCheck,
    },
  ];

  return (
    // Bagian utama komponen "Cara Kerja" (How It Works)
    <section id="how-it-works" className="relative py-20 bg-slate-50 overflow-hidden">
      {/* Garis Dekoratif Latar Belakang */}
      <div className="absolute top-[35%] left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/10 to-transparent hidden lg:block -z-10" />

      <div className="max-w-6xl w-[95%] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header/Judul Komponen */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-wider text-primary uppercase bg-secondary px-3.5 py-1.5 rounded-full"
            id="how-tag"
          >
            Alur Booking
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            id="how-title"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 font-display mt-4 mb-4"
          >
            Langkah Mudah Booking Antrian
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            id="how-subtitle"
            className="text-slate-600 font-sans"
          >
            Pelajari 4 langkah sederhana untuk reservasi layanan kami secara online dalam hitungan menit tanpa repot.
          </motion.p>
        </div>

        {/* Grid (Kotak Kisi) Langkah-langkah */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const IconComp = step.icon;
            return (
              <motion.div
                key={step.num}
                id={`how-step-${step.num}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative bg-white p-6 rounded-3xl border border-slate-100 hover:border-primary/20 hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center"
              >
                {/* Nomor Urut Langkah di Kanan Atas Kartu */}
                <div 
                  id={`how-num-${step.num}`}
                  className="absolute top-4 right-6 text-sm font-mono font-bold text-primary-light/40"
                >
                  {step.num}
                </div>

                {/* Wadah Ikon Beranimasi */}
                <div className="p-4 bg-secondary rounded-2xl text-primary mb-6 relative">
                  <IconComp className="h-7 w-7" id={`how-icon-el-${step.num}`} />
                  <div className="absolute -inset-1 bg-primary/5 rounded-2xl blur-sm -z-10" />
                </div>

                <h3 className="text-lg font-bold text-slate-900 font-display mb-2">
                  {step.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-slate-500 font-sans leading-relaxed">
                  {step.description}
                </p>

                {/* Tanda Panah Penghubung antar Kartu (hanya muncul di layar desktop) */}
                {index < 3 && (
                  <div className="hidden lg:block absolute right-[-15px] top-[40%] text-primary/20 text-xl font-bold font-mono">
                    →
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
