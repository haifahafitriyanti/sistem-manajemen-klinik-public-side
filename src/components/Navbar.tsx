/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Stethoscope, Menu, X, CalendarCheck } from 'lucide-react';

interface NavbarProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavClick, activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Menangani perubahan gaya navbar (transparansi & bayangan) saat halaman di-scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Daftar tautan navigasi utama
  const navLinks = [
    { name: 'Beranda', id: 'hero' },
    { name: 'Layanan', id: 'layanan' },
    { name: 'Dokter', id: 'dokter' },
    { name: 'Lokasi', id: 'lokasi' },
    { name: 'Kontak', id: 'kontak' },
  ];

  // Fungsi saat tautan diklik: menutup menu mobile dan memanggil onNavClick
  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onNavClick(id);
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-300 w-[95%] max-w-6xl ${
        isScrolled 
          ? 'top-4 bg-white/95 backdrop-blur-md shadow-lg border border-slate-200/60 py-3 rounded-full' 
          : 'top-6 bg-white/70 backdrop-blur-sm shadow-sm border border-white/40 py-4 rounded-full'
      }`}
    >
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Bagian Logo Klinik HAE */}
          <div 
            id="navbar-logo-container"
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => handleLinkClick('hero')}
          >
            <div className="p-2 bg-primary rounded-full text-white shadow-md shadow-primary/20">
              <Stethoscope className="h-5 w-5" id="navbar-logo-icon" />
            </div>
            <div className="hidden sm:block">
              <span id="hospital-brand-name" className="text-xl font-bold tracking-tight text-slate-950 font-display">
                Klinik <span className="text-primary font-bold">HAE</span>
              </span>
            </div>
          </div>

          {/* Navigasi untuk tampilan desktop */}
          <div id="desktop-nav-menu" className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                id={`nav-link-${link.id}`}
                onClick={() => handleLinkClick(link.id)}
                className={`text-sm font-medium tracking-wide transition-colors relative py-1 cursor-pointer ${
                  activeSection === link.id
                    ? 'text-primary'
                    : 'text-slate-600 hover:text-primary'
                }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tombol Aksi Booking untuk Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <button
              id="navbar-booking-btn"
              onClick={() => handleLinkClick('booking')}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-primary hover:bg-primary/90 shadow-md shadow-primary/20 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              <CalendarCheck className="h-4 w-4" id="navbar-booking-icon" />
              <span>Booking</span>
            </button>
          </div>

          {/* Tombol menu hamburger dan Booking untuk tampilan mobile */}
          <div className="md:hidden flex items-center gap-3">
            <button
              id="mobile-navbar-booking-btn-sm"
              onClick={() => handleLinkClick('booking')}
              className="inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold text-white bg-primary hover:bg-primary/90 shadow-sm"
            >
              Booking
            </button>
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-full text-slate-600 bg-slate-100 hover:bg-slate-200 hover:text-primary transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" id="mobile-menu-close-icon" />
              ) : (
                <Menu className="h-5 w-5" id="mobile-menu-open-icon" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Panel Menu Tampilan Mobile */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-[calc(100%+12px)] left-0 right-0 bg-white/95 backdrop-blur-xl border border-slate-100 shadow-xl rounded-2xl overflow-hidden md:hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  id={`mobile-nav-link-${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  className={`w-full text-center px-4 py-3 rounded-xl text-sm font-medium transition-colors block cursor-pointer ${
                    activeSection === link.id
                      ? 'bg-primary/10 text-primary font-semibold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-primary'
                  }`}
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-3 pb-1">
                <button
                  id="mobile-navbar-booking-btn"
                  onClick={() => handleLinkClick('booking')}
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-semibold text-white bg-primary hover:bg-primary/90 shadow-md transition-all"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>Booking Sekarang</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
