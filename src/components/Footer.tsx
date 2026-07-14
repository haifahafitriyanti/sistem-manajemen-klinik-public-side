/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Stethoscope, 
  Facebook, 
  Instagram, 
  Twitter,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';
import { CLINIC_ADDRESS_NAME, CLINIC_ADDRESS_DETAIL, CLINIC_PHONE_NUMBER, CLINIC_EMAIL } from './Lokasi';

interface FooterProps {
  onLinkClick: (sectionId: string) => void;
}

export default function Footer({ onLinkClick }: FooterProps) {
  // Mendapatkan tahun saat ini secara dinamis untuk hak cipta
  const currentYear = new Date().getFullYear();

  // Fungsi pembantu untuk menggulir ke bagian tertentu pada halaman
  const handleScroll = (id: string) => {
    onLinkClick(id);
  };

  return (
    <footer id="main-footer" className="bg-slate-900 text-slate-400 font-sans border-t border-slate-800">
      
      {/* Upper footer segment */}
      <div className="max-w-6xl w-[95%] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Kolom A: Logo Klinik, Deskripsi Singkat, dan Profil Media Sosial */}
          <div className="md:col-span-5 space-y-4">
            <div 
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => handleScroll('hero')}
            >
              <div className="p-2 bg-primary rounded-xl text-white">
                <Stethoscope className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-display">
                Klinik <span className="text-primary-light font-bold">HAE</span>
              </span>
            </div>
            
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light max-w-sm">
              Klinik HAE membidangi layanan umum & dokter spesialis berpengalaman. Kami senantiasa berkomitmen menghadirkan kemudahan reservasi antrian digital secara transparan, akurat, dan real-time.
            </p>

            {/* Ikon dan Tautan Media Sosial */}
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                referrerPolicy="no-referrer"
                rel="noopener noreferrer" 
                className="p-2.5 bg-slate-800 hover:bg-primary hover:text-white rounded-xl text-slate-400 transition-all cursor-pointer"
                title="Ikuti Facebook Kami"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                referrerPolicy="no-referrer"
                rel="noopener noreferrer" 
                className="p-2.5 bg-slate-800 hover:bg-primary hover:text-white rounded-xl text-slate-400 transition-all cursor-pointer"
                title="Ikuti Instagram Kami"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                referrerPolicy="no-referrer"
                rel="noopener noreferrer" 
                className="p-2.5 bg-slate-800 hover:bg-primary hover:text-white rounded-xl text-slate-400 transition-all cursor-pointer"
                title="Ikuti Twitter/X Kami"
              >
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Kolom B: Tautan Navigasi Cepat (Menu) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display border-b border-slate-800 pb-2">
              Menu Navigasi
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => handleScroll('hero')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Beranda Atas
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScroll('layanan')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Layanan & Spesialis
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScroll('dokter')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Daftar Praktik Dokter
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScroll('booking')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Booking Antrian Online
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScroll('lokasi')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Denah Lokasi & Map
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScroll('faq')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  FAQ Tanya Jawab
                </button>
              </li>
            </ul>
          </div>

          {/* Kolom C: Ringkasan Alamat & Info Kontak */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display border-b border-slate-800 pb-2">
              Kontak Hub Utama
            </h4>
            <div className="space-y-4 text-xs sm:text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-primary-light shrink-0 mt-0.5" />
                <span className="font-light">
                  {CLINIC_ADDRESS_NAME}, <br />
                  {CLINIC_ADDRESS_DETAIL}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-primary-light shrink-0" />
                <span className="font-mono">{CLINIC_PHONE_NUMBER}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-primary-light shrink-0" />
                <span className="font-mono">{CLINIC_EMAIL}</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bagian Bawah: Hak Cipta (Copyright) */}
      <div className="border-t border-slate-800 py-6 text-center text-xs">
        <div className="max-w-6xl w-[95%] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-light">
            &copy; {currentYear} <strong>Klinik HAE</strong>. Seluruh Hak Cipta Dilindungi Undang-Undang.
          </p>
          <p className="text-[10px] text-slate-600 font-mono">
            Bilingual Web Applet Portal &bull; Designed for Desktop & Mobile
          </p>
        </div>
      </div>

    </footer>
  );
}
