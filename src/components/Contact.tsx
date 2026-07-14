/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Sparkles, CheckCircle, Mail } from 'lucide-react';

export default function Contact() {
  // State untuk menyimpan nilai input form kontak
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  
  // State untuk melacak status pengiriman dan status keberhasilan
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  // Fungsi untuk menangani aksi pengiriman form
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSubmitting(true);
    
    // Simulasi proses pengiriman pengaduan / kontak (dummy delay)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setName('');
      setEmail('');
      setMessage('');
      
      // Auto-reset message sent card back to blank after 5 seconds
      setTimeout(() => {
        setIsSent(false);
      }, 5000);
    }, 1200);
  };

  return (
    <section id="kontak" className="relative py-20 bg-slate-50 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header / Judul Bagian Kontak */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span
            id="kontak-tag"
            className="text-xs font-bold tracking-wider text-primary uppercase bg-secondary px-3.5 py-1.5 rounded-full"
          >
            Hubungi Hub Center
          </span>
          <h2
            id="kontak-title"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 font-display mt-4 mb-4"
          >
            Saran & Pengaduan Pasien
          </h2>
          <p id="kontak-subtitle" className="text-slate-600 font-sans">
            Apakah Anda memiliki kendala mendaftar antrian, atau memerlukan informasi lebih lanjut? Tinggalkan pesan untuk Hub Center kami.
          </p>
        </div>

        {/* Kartu Pembungkus Formulir Kontak */}
        <div 
          id="contact-form-card"
          className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-10 shadow-lg"
        >
          <AnimatePresence mode="wait">
            {!isSent ? (
              <motion.form
                key="contact-unsubmitted"
                id="unsubmitted-contact-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {/* Kotak Informasi Tambahan (Callout) */}
                <span className="text-xs text-slate-400 font-sans block italic mb-2">
                  Catatan: Kontak dibawah ini dideklarasikan client-side.
                  {/* TODO: Hubungkan form ini dengan REST API pengaduan klinik di masa mendatang */}
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Input Nama Lengkap */}
                  <div className="flex flex-col gap-1.5" id="contact-name-wrapper">
                    <label htmlFor="contact-name" className="text-xs font-bold text-slate-700">
                      Nama Lengkap <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Masukkan nama Anda"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-primary/50 transition-all"
                    />
                  </div>

                  {/* Input Alamat Email */}
                  <div className="flex flex-col gap-1.5" id="contact-email-wrapper">
                    <label htmlFor="contact-email" className="text-xs font-bold text-slate-700">
                      Alamat Email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Contoh: nama@domain.com"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-primary/50 transition-all"
                    />
                  </div>
                </div>

                {/* Input Area Teks (Textarea) untuk Pesan / Keluhan */}
                <div className="flex flex-col gap-1.5" id="contact-message-wrapper">
                  <label htmlFor="contact-message" className="text-xs font-bold text-slate-700">
                    Isi Pesan / Pertanyaan <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan pesan, masukan, atau kendala Anda di sini secara lengkap..."
                    rows={4}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-primary/50 transition-all resize-none"
                  />
                </div>

                {/* Tombol Kirim Pesan */}
                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    id="contact-submit-btn"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-sm shadow-md shadow-primary/10 transition disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                          className="w-4 h-4 border-2 border-white border-t-transparent rounded-full inline-block"
                        />
                        <span>Mengirimkan...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" id="contact-send-icon" />
                        <span>Kirim Pesan</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            ) : (
              /* Tampilan Pesan Berhasil (Sukses) setelah form dikirim dengan animasi */
              <motion.div
                key="contact-submitted"
                id="contact-submitted-screen"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="py-10 text-center flex flex-col items-center"
              >
                <div className="p-4 bg-emerald-100 text-emerald-600 rounded-full mb-4">
                  <CheckCircle className="h-10 w-10 animate-bounce" />
                </div>
                <h3 className="text-xl font-bold font-display text-slate-900 tracking-tight mb-2">
                  Pesan Terkirim Ke Hub Center!
                </h3>
                <p className="text-sm text-slate-500 max-w-sm mx-auto font-sans leading-relaxed">
                  Terima kasih atas laporan Anda. Hub Center kami akan segera menindaklanjuti keluhan Anda via detail email yang dicantumkan.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSent(false)}
                  className="mt-6 text-xs text-primary font-bold hover:underline cursor-pointer"
                >
                  Tulis Pesan Baru
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
