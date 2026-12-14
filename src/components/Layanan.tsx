/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Heart, Activity, Brain, Shield, Sparkles, AlertCircle, Baby, Scissors, Eye, Smile, RefreshCw } from 'lucide-react';
import { Specialization } from '../types';

interface LayananProps {
  specializations: Specialization[];
  selectedSpecialty: string | null;
  onSelectSpecialty: (slug: string | null) => void;
  isLoading: boolean;
  error?: string | null;
  onRetry?: () => void;
}

// Pemetaan (Mapping) nama string ikon dari API ke komponen ikon Lucide
const ICON_MAP: Record<string, React.ComponentType<{ className?: string; id?: string }>> = {
  heart:        Heart,
  'heart-pulse': Heart,
  brain:        Brain,
  baby:         Baby,
  scissors:     Scissors,
  stethoscope:  Activity,
  eye:          Eye,
  smile:        Smile,
};

// Fungsi pembantu untuk mendapatkan komponen ikon
// Jika ikon ada di pemetaan, gunakan itu. Jika tidak, tebak dari namanya
function getIconComponent(
  icon: string | null,
  name: string
): React.ComponentType<{ className?: string; id?: string }> {
  if (icon && ICON_MAP[icon]) return ICON_MAP[icon];
  // Alternatif: menebak ikon berdasarkan bagian dari nama spesialisasi
  const n = name.toLowerCase();
  if (n.includes('jantung') || n.includes('cardio'))  return Heart;
  if (n.includes('anak')    || n.includes('pedia'))   return Sparkles;
  if (n.includes('saraf')   || n.includes('neuro'))   return Brain;
  if (n.includes('bedah')   || n.includes('orto'))    return Activity;
  return Shield;
}

export default function Layanan({
  specializations,
  selectedSpecialty,
  onSelectSpecialty,
  isLoading,
  error,
  onRetry,
}: LayananProps) {
  return (
    // Bagian Utama Daftar Layanan / Spesialisasi Medis
    <section id="layanan" className="relative py-20 bg-white">
      <div className="max-w-6xl w-[95%] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header Bagian Layanan */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <span
              id="layanan-tag"
              className="text-xs font-bold tracking-wider text-primary uppercase bg-secondary px-3.5 py-1.5 rounded-full"
            >
              Spesialisasi Klinik
            </span>
            <h2
              id="layanan-title"
              className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 font-display mt-4"
            >
              Layanan Medis Unggulan
            </h2>
            <p id="layanan-subtitle" className="text-slate-600 font-sans mt-2 max-w-xl">
              Pilih spesialisasi yang Anda butuhkan untuk menyaring dokter dan jadwal dengan cepat.
            </p>
          </div>

          {/* Tombol Tampilkan Semua untuk me-reset pilihan spesialisasi */}
          {selectedSpecialty && (
            <button
              id="reset-specialty-filter"
              onClick={() => onSelectSpecialty(null)}
              className="mt-4 md:mt-0 px-4 py-2 text-sm font-semibold text-primary hover:text-primary-dark hover:bg-slate-50 border border-slate-200 rounded-xl transition cursor-pointer"
            >
              Tampilkan Semua ({specializations.reduce((s, c) => s + c.doctors_count, 0)})
            </button>
          )}
        </div>

        {/* Tampilan Efek Pemuatan (Loading Skeletons) saat data sedang diambil */}
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-pulse">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-40 bg-slate-100 rounded-3xl" />
            ))}
          </div>
        ) : error ? (
          <div className="p-8 text-center rounded-3xl bg-amber-50 border border-amber-100" id="layanan-error-state">
            <AlertCircle className="h-8 w-8 text-amber-600 mx-auto mb-2" />
            <p className="text-sm font-medium text-amber-900 mb-3">
              Data spesialisasi tidak dapat dimuat saat ini.
            </p>
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold transition cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Coba Lagi</span>
              </button>
            )}
          </div>
        ) : specializations.length === 0 ? (
          <div className="p-8 text-center rounded-3xl bg-slate-50 border border-slate-100" id="layanan-empty-dataset">
            {/* Tampilan bila data spesialisasi kosong dari server */}
            <AlertCircle className="h-8 w-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-slate-500">Tidak ada pengelompokan spesialisasi saat ini.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {specializations.map((item, index) => {
              const IconComp = getIconComponent(item.icon, item.name);
              const isSelected = selectedSpecialty === item.slug;

              return (
                <motion.div
                  key={item.slug}
                  id={`specialty-card-${index}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  whileHover={{ y: -4 }}
                  onClick={() => onSelectSpecialty(isSelected ? null : item.slug)}
                  className={`p-6 rounded-3xl border transition-all duration-200 cursor-pointer text-center relative overflow-hidden ${
                    isSelected
                      ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20'
                      : 'bg-white border-slate-100 hover:border-primary/20 hover:bg-secondary/15 hover:shadow-sm'
                  }`}
                >
                  {/* Area Ikon untuk masing-masing Spesialisasi */}
                  <div
                    className={`p-4 mx-auto w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${
                      isSelected ? 'bg-white/15 text-white' : 'bg-secondary text-primary'
                    }`}
                  >
                    <IconComp className="h-8 w-8" id={`specialty-icon-${index}`} />
                  </div>

                  <h3 className="font-bold text-base font-display tracking-tight leading-tight mb-1">
                    {item.name}
                  </h3>

                  <p className={`text-xs ${isSelected ? 'text-white/80' : 'text-slate-500'}`}>
                    {item.doctors_count} Dokter Praktik
                  </p>

                  {/* Indikator Titik Putih yang menandakan kartu sedang dipilih/aktif */}
                  {isSelected && (
                    <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-white" />
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
