/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// ---------------------------------------------------------------------------
// Response standar (envelope) yang dikembalikan oleh setiap endpoint backend
// ---------------------------------------------------------------------------
export interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  message: string;
  errors?: Record<string, string[]>;
}

// ---------------------------------------------------------------------------
// Kategori / spesialisasi dokter
// ---------------------------------------------------------------------------
export interface Specialization {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  doctors_count: number;
}

// ---------------------------------------------------------------------------
// Entitas Dokter beserta jadwalnya
// ---------------------------------------------------------------------------
export interface DoctorSchedule {
  day_of_week: 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat' | 'Sabtu' | 'Minggu';
  start_time: string;               // "08:00"
  end_time: string;                 // "12:00"
  slot_duration_minutes: number;
}

export interface Doctor {
  id: number;
  name: string;
  slug: string;
  specialization: string;
  consultation_fee: number;         // integer rupiah, e.g. 150000
  photo: string | null;             // full URL or null
  bio: string | null;
  years_experience: number | null;
  doctor_category_id: number | null;
  category: {
    id: number;
    name: string | null;
    slug: string | null;
    icon: string | null;
  } | null;
  schedules: DoctorSchedule[];
}

// ---------------------------------------------------------------------------
// Slot waktu ketersediaan dokter
// ---------------------------------------------------------------------------
export interface Slot {
  time: string;
  available: boolean;
}

export interface SlotResponse {
  date: string;
  day: string;
  slots: Slot[];
}

// ---------------------------------------------------------------------------
// Janji Temu (Appointment)
// ---------------------------------------------------------------------------
export interface AppointmentBody {
  doctor_id: number;
  patient_name: string;
  insurance_type: string;
  patient_id?: string;
  phone: string;
  email?: string;
  preferred_date: string;
  preferred_time: string;
  complaint?: string;
}

export interface AppointmentSuccessResponse {
  id: number;
  queue_number: number;
  patient_name: string;
  date: string;
  time_slot: string;
  status: string;
  doctor: {
    name: string;
    specialization: string;
  };
}

// ---------------------------------------------------------------------------
// Bentuk pesan error validasi (digunakan pada blok catch)
// ---------------------------------------------------------------------------
export interface ValidationErrorResponse {
  message: string;
  errors?: Record<string, string[]>;
}
