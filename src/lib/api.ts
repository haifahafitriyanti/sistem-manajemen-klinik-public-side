/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  ApiEnvelope,
  Doctor,
  Specialization,
  SlotResponse,
  AppointmentBody,
  AppointmentSuccessResponse,
} from '../types';

// ---------------------------------------------------------------------------
// Konfigurasi URL API
// ---------------------------------------------------------------------------
export const API_BASE_URL = (
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://127.0.0.1:8000/api'
).replace(/\/$/, '');

export const INTERNAL_APP_URL =
  (import.meta.env.VITE_INTERNAL_APP_URL as string | undefined) ?? 'http://127.0.0.1:8000/login';

// ---------------------------------------------------------------------------
// Fungsi Pembantu (Helpers)
// ---------------------------------------------------------------------------
export const INDONESIAN_DAYS = [
  'Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu',
] as const;

export function getIndonesianDayName(dateStr: string): string {
  return INDONESIAN_DAYS[new Date(dateStr).getDay()];
}

export function formatRupiah(amount: number): string {
  return 'Rp ' + amount.toLocaleString('id-ID', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

// ---------------------------------------------------------------------------
// Struktur error API (dilempar pada status non-2xx atau success:false)
// ---------------------------------------------------------------------------
interface ApiError {
  status: number;
  message: string;
  errors?: Record<string, string[]>;
}

function makeError(status: number, message: string, errors?: Record<string, string[]>): ApiError {
  return { status, message, ...(errors ? { errors } : {}) };
}

/**
 * Membuka paket respons yang membawa format { success, data, message }.
 * Melemparkan ApiError terstruktur saat terjadi kegagalan.
 */
async function unwrap<T>(response: Response): Promise<T> {
  let json: ApiEnvelope<T>;
  try {
    json = (await response.json()) as ApiEnvelope<T>;
  } catch {
    throw makeError(response.status, `Gagal memproses respons server (HTTP ${response.status})`);
  }

  if (!response.ok || !json.success) {
    throw makeError(response.status, json.message ?? `HTTP ${response.status}`, json.errors);
  }

  return json.data;
}

// ---------------------------------------------------------------------------
// Klien API (ApiClient)
// ---------------------------------------------------------------------------
export const ApiClient = {
  // ── Spesialisasi (Specializations) ──────────────────────────────────────────────────────

  async getSpecializations(): Promise<Specialization[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/specializations`, {
        headers: { Accept: 'application/json' },
      });
      return unwrap<Specialization[]>(res);
    } catch (err: unknown) {
      const e = err as ApiError;
      if (e.status !== undefined) throw e;
      throw makeError(503, 'Gagal menghubungkan ke server API');
    }
  },

  // ── Dokter (Doctors) ──────────────────────────────────────────────────────────────

  async getDoctors(
    opts?: { specialization?: string; search?: string }
  ): Promise<Doctor[]> {
    try {
      const params = new URLSearchParams();
      if (opts?.specialization) params.set('specialization', opts.specialization);
      if (opts?.search)         params.set('search', opts.search);
      const qs = params.toString() ? `?${params.toString()}` : '';

      const res = await fetch(`${API_BASE_URL}/doctors${qs}`, {
        headers: { Accept: 'application/json' },
      });
      return unwrap<Doctor[]>(res);
    } catch (err: unknown) {
      const e = err as ApiError;
      if (e.status !== undefined) throw e;
      throw makeError(503, 'Gagal menghubungkan ke server API');
    }
  },

  // ── Slot Waktu (Slots) ─────────────────────────────────────────────────────────────────

  async getSlots(doctorId: number, dateStr: string): Promise<SlotResponse> {
    try {
      const res = await fetch(
        `${API_BASE_URL}/doctors/${doctorId}/slots?date=${encodeURIComponent(dateStr)}`,
        { headers: { Accept: 'application/json' } }
      );

      if (res.status === 404) {
        const json = await res.json().catch(() => ({ message: 'Dokter tidak praktik pada hari ini' })) as { message?: string };
        throw makeError(404, json.message ?? 'Dokter tidak praktik pada hari ini');
      }

      return unwrap<SlotResponse>(res);
    } catch (err: unknown) {
      const e = err as ApiError;
      if (e.status !== undefined) throw e;
      throw makeError(503, 'Gagal menghubungkan ke server API');
    }
  },

  // ── Pembuatan Janji Temu (Create appointment) ────────────────────────────────────────────────────

  async createAppointment(body: AppointmentBody): Promise<AppointmentSuccessResponse> {
    try {
      const res = await fetch(`${API_BASE_URL}/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
      });

      if (res.status === 409) throw makeError(409, 'Slot waktu tersebut sudah diambil, silakan pilih slot lain');
      if (res.status === 429) throw makeError(429, 'Koneksi terlalu padat (Rate limited). Sistem dibatasi 10 request per menit. Silakan tunggu sebentar dan coba lagi.');

      if (res.status === 422) {
        const json = await res.json().catch(() => ({ message: 'Validasi gagal', errors: {} })) as {
          message?: string;
          errors?: Record<string, string[]>;
        };
        throw makeError(422, json.message ?? 'Validasi gagal', json.errors ?? {});
      }

      return unwrap<AppointmentSuccessResponse>(res);
    } catch (err: unknown) {
      const e = err as ApiError;
      if (e.status !== undefined) throw e;
      throw makeError(503, 'Gagal menghubungkan ke server API');
    }
  },

};
