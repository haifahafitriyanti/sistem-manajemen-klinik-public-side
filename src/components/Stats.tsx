/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Award, Users, Shield, Heart } from 'lucide-react';

// DATA STATISTIK - Ubah angka statistik Klinik HAE di sini
export const STAT_CARDS_DATA = [
  {
    id: 'stat-doctors',
    value: '12',
    label: 'Dokter Spesialis',
    description: 'Berdinas aktif setiap pekan',
    icon: Users,
  },
  {
    id: 'stat-patients',
    value: '11.000+',
    label: 'Pasien Terlayani',
    description: 'Puas akan layanan cepat kami',
    icon: Heart,
  },
  {
    id: 'stat-experience',
    value: '12 Tahun',
    label: 'Pengalaman Medis',
    description: 'Dedikasi melayani masyarakat',
    icon: Award,
  },
  {
    id: 'stat-rating',
    value: '4.9 / 5',
    label: 'Rating Kepercayaan',
    description: 'Dari ulasan pasien nyata',
    icon: Shield,
  },
];

export default function Stats() {
  return (
    // Bagian utama komponen statistik
    <section id="stats" className="relative bg-white py-12 border-y border-slate-100 z-20">
      <div className="max-w-6xl w-[95%] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Melakukan iterasi dan merender setiap kartu statistik dengan animasi muncul saat terlihat (whileInView) */}
          {STAT_CARDS_DATA.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={stat.id}
                id={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group flex items-start gap-4 p-6 rounded-2xl bg-slate-50/50 hover:bg-secondary/20 hover:shadow-inner transition-all duration-300 border border-slate-100"
              >
                <div className="p-3 bg-secondary rounded-xl text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <IconComponent className="h-6 w-6" id={`stat-icon-${stat.id}`} />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 font-mono tracking-tight group-hover:text-primary transition-colors">
                    {stat.value}
                  </h3>
                  <p className="text-sm font-semibold text-slate-800 font-sans tracking-wide">
                    {stat.label}
                  </p>
                  <p className="text-xs text-slate-500 font-sans mt-0.5">
                    {stat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
