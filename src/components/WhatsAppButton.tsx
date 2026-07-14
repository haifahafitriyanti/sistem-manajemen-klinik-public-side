/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MessageCircle } from 'lucide-react';

// KONSTANTA WHATSAPP - Konfigurasi nomor telepon dan teks sapaan default di sini
export const WHATSAPP_PHONE_NUMBER = "6281254969178"; 
export const WHATSAPP_WELCOME_TEXT = "Halo Klinik HAE, saya ingin menanyakan perihal layanan antrian online.";

export default function WhatsAppButton() {
  // Membuat URL khusus API WhatsApp lengkap dengan encode teks sapaan
  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(WHATSAPP_WELCOME_TEXT)}`;

  return (
    <div 
      id="floating-whatsapp-container"
      className="fixed bottom-6 right-6 z-50 pointer-events-auto"
    >
      <a
        id="whatsapp-float-link"
        href={whatsappUrl}
        target="_blank"
        referrerPolicy="no-referrer"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center p-4 bg-primary hover:bg-primary-dark text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95"
        aria-label="Contact us on WhatsApp"
      >
        {/* Efek Animasi Gelombang (Ripple) yang berdenyut di belakang tombol */}
        <span className="absolute inset-0 rounded-full bg-primary/40 -z-10 animate-ping group-hover:animate-none" />

        {/* Lencana / Tooltip bantuan melayang yang muncul saat kursor diarahkan (hover) */}
        <span className="absolute bottom-full right-0 mb-2 whitespace-nowrap bg-slate-900/90 backdrop-blur-sm text-white text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-lg border border-slate-800 shadow-md opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
          Ada pertanyaan? Chat WA
        </span>

        {/* Ikon Lingkaran Pesan Lucide sebagai logo tombol obrolan (chat) */}
        <MessageCircle className="h-6 w-6 stroke-2" id="whatsapp-icon" />
      </a>
    </div>
  );
}
