/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import HowItWorks from './components/HowItWorks';
import Layanan from './components/Layanan';
import DaftarDokter from './components/DaftarDokter';
import BookingForm from './components/BookingForm';
import Lokasi from './components/Lokasi';
import FAQ from './components/FAQ';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';
import { ApiClient, ApiError } from './lib/api';
import { Doctor, Specialization } from './types';

export default function App() {
  // State untuk menyimpan daftar dokter dan status pemuatannya
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [isLoadingDoctors, setIsLoadingDoctors] = useState(true);
  const [errorDoctors, setErrorDoctors] = useState<string | null>(null);

  // State untuk menyimpan daftar spesialisasi
  const [specializations, setSpecializations] = useState<Specialization[]>([]);
  const [isLoadingSpecializations, setIsLoadingSpecializations] = useState(true);
  const [errorSpecializations, setErrorSpecializations] = useState<string | null>(null);

  // Filter untuk pilihan spesialisasi dan dokter
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(null);
  const [selectedDoctorId, setSelectedDoctorId] = useState<number | null>(null);

  // State untuk melacak bagian halaman yang sedang aktif
  const [activeSection, setActiveSection] = useState('hero');

  // Controller untuk mencegah duplicate request & race condition
  const doctorsAbortRef = useRef<AbortController | null>(null);
  const specsAbortRef = useRef<AbortController | null>(null);

  // ── Memuat data spesialisasi dengan pencegahan race condition ────────────────────────────────────
  const loadSpecializations = useCallback(async () => {
    specsAbortRef.current?.abort();
    const controller = new AbortController();
    specsAbortRef.current = controller;

    setIsLoadingSpecializations(true);
    setErrorSpecializations(null);
    try {
      const data = await ApiClient.getSpecializations(controller.signal);
      if (controller.signal.aborted) return;
      setSpecializations(data);
    } catch (err: unknown) {
      if ((err as ApiError)?.isAborted || controller.signal.aborted) return;
      console.error('Failed to fetch specializations:', err);
      setSpecializations([]);
      setErrorSpecializations('API_UNREACHABLE');
    } finally {
      if (!controller.signal.aborted) {
        setIsLoadingSpecializations(false);
      }
    }
  }, []);

  useEffect(() => {
    loadSpecializations();
    return () => {
      specsAbortRef.current?.abort();
    };
  }, [loadSpecializations]);

  // ── Memuat data dokter (akan dijalankan ulang jika selectedSpecialty berubah) ─────────────────
  const loadDoctors = useCallback(async (specialtySlug: string | null = null) => {
    doctorsAbortRef.current?.abort();
    const controller = new AbortController();
    doctorsAbortRef.current = controller;

    setIsLoadingDoctors(true);
    setErrorDoctors(null);
    try {
      const data = await ApiClient.getDoctors(
        specialtySlug ? { specialization: specialtySlug } : undefined,
        controller.signal
      );
      if (controller.signal.aborted) return;
      setDoctors(data);
    } catch (err: unknown) {
      if ((err as ApiError)?.isAborted || controller.signal.aborted) return;
      console.error('Failed to fetch doctors:', err);
      setErrorDoctors('API_UNREACHABLE');
    } finally {
      if (!controller.signal.aborted) {
        setIsLoadingDoctors(false);
      }
    }
  }, []);

  useEffect(() => {
    loadDoctors(selectedSpecialty);
    return () => {
      doctorsAbortRef.current?.abort();
    };
  }, [selectedSpecialty, loadDoctors]);

  // Retry manual: muat ulang dokter dan juga spesialisasi jika sebelumnya gagal
  const handleRetryAll = useCallback(() => {
    loadDoctors(selectedSpecialty);
    if (errorSpecializations || specializations.length === 0) {
      loadSpecializations();
    }
  }, [loadDoctors, loadSpecializations, selectedSpecialty, errorSpecializations, specializations.length]);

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
      const sections = ['hero', 'layanan', 'dokter', 'booking', 'lokasi'];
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
          error={errorSpecializations}
          onRetry={loadSpecializations}
        />

        <DaftarDokter
          doctors={doctors}
          specializations={specializations}
          selectedSpecialty={selectedSpecialty}
          onSelectSpecialty={handleSelectSpecialty}
          onSelectDoctorForBooking={handleSelectDoctorForBooking}
          isLoading={isLoadingDoctors}
          error={errorDoctors}
          onRetry={handleRetryAll}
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
        <Footer onLinkClick={handleScrollToSection} />
      </div>
    </div>
  );
}
