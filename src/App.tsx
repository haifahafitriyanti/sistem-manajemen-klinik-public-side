/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import HowItWorks from './components/HowItWorks';
import Layanan from './components/Layanan';
import DaftarDokter from './components/DaftarDokter';
import BookingForm from './components/BookingForm';
import Lokasi from './components/Lokasi';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';
import { ApiClient } from './lib/api';
import { Doctor, Specialization } from './types';

export default function App() {
  // State untuk menyimpan daftar dokter dan status pemuatannya
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [isLoadingDoctors, setIsLoadingDoctors] = useState(true);
  const [errorDoctors, setErrorDoctors] = useState<string | null>(null);

  // State untuk menyimpan daftar spesialisasi
  const [specializations, setSpecializations] = useState<Specialization[]>([]);
  const [isLoadingSpecializations, setIsLoadingSpecializations] = useState(true);

  // Filter untuk pilihan spesialisasi dan dokter
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(null);
  const [selectedDoctorId, setSelectedDoctorId] = useState<number | null>(null);

  // State untuk melacak bagian halaman yang sedang aktif
  const [activeSection, setActiveSection] = useState('hero');

  // ── Memuat data spesialisasi hanya sekali saat komponen pertama kali dirender ────────────────────────────────────
  useEffect(() => {
    ApiClient.getSpecializations()
      .then(setSpecializations)
      .catch(() => setSpecializations([]))
      .finally(() => setIsLoadingSpecializations(false));
  }, []);

  // ── Memuat data dokter (akan dijalankan ulang jika selectedSpecialty berubah) ─────────────────
  const loadDoctors = useCallback(async (specialtySlug: string | null = null) => {
    setIsLoadingDoctors(true);
    setErrorDoctors(null);
    try {
      const data = await ApiClient.getDoctors(
        specialtySlug ? { specialization: specialtySlug } : undefined
      );
      setDoctors(data);
    } catch (err: unknown) {
      console.error('Failed to fetch doctors:', err);
      setErrorDoctors('API_UNREACHABLE');
    } finally {
      setIsLoadingDoctors(false);
    }
  }, []);

  useEffect(() => {
    loadDoctors(selectedSpecialty);
  }, [selectedSpecialty, loadDoctors]);

  // ── Pemilihan spesialisasi: memperbarui state, yang memicu pengambilan ulang dokter via useEffect ──────
  const handleSelectSpecialty = (slug: string | null) => {
    setSelectedSpecialty(slug);
  };

  // ── Fungsi untuk menggulir halaman secara halus ke bagian tertentu ─────────────────────────────────────────────────────────
  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const offsetPosition = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  // Menetapkan ID dokter yang dipilih dan menggulir ke form booking
  const handleSelectDoctorForBooking = (doctorId: number) => {
    setSelectedDoctorId(doctorId);
    setTimeout(() => handleScrollToSection('booking'), 50);
  };

  // Memuat ulang data dokter setelah pemesanan berhasil dilakukan
  const handleBookingSuccess = () => {
    loadDoctors(selectedSpecialty);
  };

  // ── Melacak bagian aktif berdasarkan posisi scroll halaman ──────────────────────────────────────────────
  useEffect(() => {
    const handler = () => {
      const sections = ['hero', 'layanan', 'dokter', 'booking', 'lokasi', 'kontak'];
      const scrollPos = window.scrollY + 120;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <div id="klinik-hae-root-wrapper" className="min-h-screen bg-white text-slate-850 antialiased font-sans print:bg-transparent">
      <div className="print:hidden">
        <Navbar onNavClick={handleScrollToSection} activeSection={activeSection} />
        <WhatsAppButton />
        <Hero onCtaClick={handleScrollToSection} />
        <Stats />
        <HowItWorks />

        <Layanan
          specializations={specializations}
          selectedSpecialty={selectedSpecialty}
          onSelectSpecialty={handleSelectSpecialty}
          isLoading={isLoadingSpecializations}
        />

        <DaftarDokter
          doctors={doctors}
          specializations={specializations}
          selectedSpecialty={selectedSpecialty}
          onSelectSpecialty={handleSelectSpecialty}
          onSelectDoctorForBooking={handleSelectDoctorForBooking}
          isLoading={isLoadingDoctors}
          error={errorDoctors}
          onRetry={() => loadDoctors(selectedSpecialty)}
        />
      </div>

      <BookingForm
        doctors={doctors}
        selectedDoctorId={selectedDoctorId}
        onSelectDoctor={setSelectedDoctorId}
        onBookingSuccess={handleBookingSuccess}
      />

      <div className="print:hidden">
        <Lokasi />
        <FAQ />
        <Contact />
        <Footer onLinkClick={handleScrollToSection} />
      </div>
    </div>
  );
}
