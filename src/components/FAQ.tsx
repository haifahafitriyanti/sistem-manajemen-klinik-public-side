/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';

// Tipe data (interface) untuk daftar pertanyaan umum (FAQ)
interface FaqItem {
  id: string;
  qn: string;
  ans: string;
}

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  // Data statis untuk daftar Pertanyaan dan Jawaban (FAQ)
  const faqs: FaqItem[] = [
    {
      id: 'faq-1',
      qn: 'Bagaimana cara melakukan booking secara online?',
      ans: 'Anda cukup scroll ke halaman "Booking", tentukan Dokter Spesialis, pilih Tanggal, klik salah satu Jam/Slot waktu luang yang masih aktif, isi Nama & Nomor Telepon, kemudian klik tombol "Konfirmasi & Booking". Nomor antrian Anda langsung tercatat secara realtime.'
    },
    {
      id: 'faq-2',
      qn: 'Apakah saya bisa melakukan booking untuk anggota keluarga lain?',
      ans: 'Sangat bisa. Pada Step D (Data Pasien), isikan nama lengkap, nomor telepon, dan nomor identitas keluarga Anda yang akan diperiksa oleh dokter, meskipun pendaftarannya dibantu melalui perangkat handphone Anda.'
    },
    {
      id: 'faq-3',
      qn: 'Bagaimana jika Dokter Utama yang bersangkutan berhalangan praktik?',
      ans: 'Jika dokter berhalangan mendadak, administrasi Klinik HAE akan segera memberitahu Anda lewat WhatsApp/Telepon ke nomor yang Anda daftarkan guna penjadwalan ulang (reschedule) atau menawarkan peralihan ke dokter pengganti spesialisasi serupa.'
    },
    {
      id: 'faq-4',
      qn: 'Apakah Klinik HAE bekerja sama dengan rujukan BPJS / asuransi?',
      ans: 'Ya. Klinik HAE melayani rujukan rontgen, apotek BPJS Kesehatan, serta asuransi swasta utama korporat. Harap membawa dokumen surat rujukan dari FKTP Tingkat I asli dan kartu identitas saat melakukan kedatangan konfirmasi di meja resepsionis.'
    },
    {
      id: 'faq-5',
      qn: 'Berapakah batas keterlambatan sesampainya di klinik setelah booking?',
      ans: 'Kami merekomendasikan pasien untuk tiba di lokasi setidaknya 15 menit sebelum slot waktu janji temu guna validasi berkas / pencocokan rekam medis. Jika terlambat melebihi 15 menit setelah waktu slot Anda terlewati, antrian akan digeser ke urutan berikutnya.'
    },
    {
      id: 'faq-6',
      qn: 'Apakah biaya pemeriksaan dokter yang tertera sudah termasuk obat-obatan?',
      ans: 'Nominal Biaya Konsultasi yang tecantum (misalnya Rp 150.000) mencakup sesi tatap muka dan pemeriksaan dasar fisik oleh Dokter Spesialis. Biaya tersebut belum termasuk tindakan bedah khusus, pengerjaan penunjang (laboratorium/Rontgen), maupun obat-obatan.'
    }
  ];

  // Fungsi untuk menangani aksi buka/tutup (toggle) pada item akordeon
  const handleToggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    // Bagian Utama Komponen FAQ
    <section id="faq" className="relative py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header / Judul Bagian FAQ */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span
            id="faq-tag"
            className="text-xs font-bold tracking-wider text-primary uppercase bg-secondary px-3.5 py-1.5 rounded-full"
          >
            Pertanyaan Umum
          </span>
          <h2
            id="faq-title"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 font-display mt-4 mb-4"
          >
            Tanya Jawab Seputar Layanan
          </h2>
          <p id="faq-subtitle" className="text-slate-600 font-sans">
            Temukan jawaban cepat atas pertanyaan-pertanyaan mendasar seputar proses antrian, administrasi rujukan, serta ketentuan periksa di Klinik HAE.
          </p>
        </div>

        {/* Daftar Akordeon (Accordion) FAQ */}
        <div className="space-y-4" id="faq-accordion-container">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-secondary/15 border-primary/30 shadow-md shadow-primary/5'
                    : 'bg-white border-slate-100 hover:border-slate-300'
                }`}
              >
                {/* Baris Pemicu (Trigger) untuk Buka/Tutup Jawaban */}
                <button
                  type="button"
                  id={`faq-trigger-${faq.id}`}
                  onClick={() => handleToggle(faq.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                >
                  <div className="flex items-center gap-3 pr-4">
                    <HelpCircle className={`h-5 w-5 shrink-0 ${isOpen ? 'text-primary' : 'text-slate-400'}`} />
                    <span className="font-bold text-slate-900 text-sm sm:text-base font-display">
                      {faq.qn}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-slate-400 transition-transform duration-300 shrink-0 ${
                      isOpen ? 'transform rotate-180 text-primary' : ''
                    }`}
                  />
                </button>

                {/* Konten Jawaban dengan Animasi Buka/Tutup */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-content-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-1 text-slate-600 text-xs sm:text-sm font-sans font-light leading-relaxed border-t border-slate-100/60">
                        {faq.ans}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
