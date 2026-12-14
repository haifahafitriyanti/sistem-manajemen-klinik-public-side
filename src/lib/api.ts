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
  (import.meta.env?.VITE_API_BASE_URL as string | undefined) ?? 'http://127.0.0.1:8000/api'
).replace(/\/$/, '');

export const INTERNAL_APP_URL =
  (import.meta.env?.VITE_INTERNAL_APP_URL as string | undefined) ?? 'http://127.0.0.1:8000/login';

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
export interface ApiError {
  status: number;
  message: string;
  errors?: Record<string, string[]>;
  isAborted?: boolean;
  isTimeout?: boolean;
  isNetworkError?: boolean;
}

function makeError(
  status: number,
  message: string,
  extra?: Partial<Omit<ApiError, 'status' | 'message'>>
): ApiError {
  return { status, message, ...(extra ?? {}) };
}

// ---------------------------------------------------------------------------
// Konfigurasi Retry & Timeout untuk GET Request
// ---------------------------------------------------------------------------
const GET_RETRY_DELAYS_MS = [1000, 2000, 4000] as const; // Maksimal 3 retry: 1s, 2s, 4s
const GET_TIMEOUT_MS = 12000;

function isAbortError(err: unknown): boolean {
  return err instanceof DOMException
    ? err.name === 'AbortError'
    : typeof err === 'object' && err !== null && (err as { name?: string }).name === 'AbortError';
}

function isRetryableStatus(status: number, hasValidationErrors: boolean): boolean {
  // Jangan pernah retry error client / validasi / authorization (4xx)
  if (status >= 400 && status < 500) return false;
  if (hasValidationErrors) return false;
  // Retry hanya untuk HTTP 502/503/504 dan HTTP 500 yang bersifat sementara
  return status === 500 || status === 502 || status === 503 || status === 504;
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(makeError(0, 'Request dibatalkan', { isAborted: true }));
      return;
    }

    const onAbort = () => {
      clearTimeout(timer);
      reject(makeError(0, 'Request dibatalkan', { isAborted: true }));
    };

    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);

    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

/**
 * Melakukan fetch GET dengan timeout per percobaan dan automatic retry
 * (maksimal 3 retry dengan exponential backoff 1s, 2s, 4s).
 */
async function fetchGetWithRetry(url: string, signal?: AbortSignal): Promise<Response> {
  const maxAttempts = GET_RETRY_DELAYS_MS.length + 1;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    if (signal?.aborted) {
      throw makeError(0, 'Request dibatalkan', { isAborted: true });
    }

    const attemptController = new AbortController();
    let timedOut = false;

    const onCallerAbort = () => attemptController.abort();
    signal?.addEventListener('abort', onCallerAbort, { once: true });

    const timeoutId = setTimeout(() => {
      timedOut = true;
      attemptController.abort();
    }, GET_TIMEOUT_MS);

    try {
      const res = await fetch(url, {
        headers: { Accept: 'application/json' },
        signal: attemptController.signal,
      });

      clearTimeout(timeoutId);
      signal?.removeEventListener('abort', onCallerAbort);

      if (res.ok) {
        return res;
      }

      // Periksa apakah status HTTP termasuk kegagalan sementara yang layak di-retry
      if (isRetryableStatus(res.status, false) && attempt < GET_RETRY_DELAYS_MS.length) {
        await sleep(GET_RETRY_DELAYS_MS[attempt], signal);
        continue;
      }

      return res;
    } catch (err: unknown) {
      clearTimeout(timeoutId);
      signal?.removeEventListener('abort', onCallerAbort);

      // Jika dibatalkan langsung oleh caller (unmount / filter berubah), hentikan segera tanpa retry
      if (signal?.aborted) {
        throw makeError(0, 'Request dibatalkan', { isAborted: true });
      }

      const isTimeout = timedOut && isAbortError(err);
      const isLastAttempt = attempt >= GET_RETRY_DELAYS_MS.length;

      if (!isLastAttempt) {
        await sleep(GET_RETRY_DELAYS_MS[attempt], signal);
        continue;
      }

      if (isTimeout) {
        throw makeError(504, 'Waktu koneksi ke server habis (timeout)', { isTimeout: true });
      }

      throw makeError(503, 'Gagal menghubungkan ke server API', { isNetworkError: true });
    }
  }

  throw makeError(503, 'Gagal menghubungkan ke server API', { isNetworkError: true });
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
    throw makeError(
      response.status,
      json.message ?? `HTTP ${response.status}`,
      json.errors ? { errors: json.errors } : undefined
    );
  }

  return json.data;
}

// ---------------------------------------------------------------------------
// Klien API (ApiClient)
// ---------------------------------------------------------------------------
export const ApiClient = {
  // ── Spesialisasi (Specializations) ──────────────────────────────────────────────────────

  async getSpecializations(signal?: AbortSignal): Promise<Specialization[]> {
    const res = await fetchGetWithRetry(`${API_BASE_URL}/specializations`, signal);
    return unwrap<Specialization[]>(res);
  },

  // ── Dokter (Doctors) ──────────────────────────────────────────────────────────────

  async getDoctors(
    opts?: { specialization?: string; search?: string },
    signal?: AbortSignal
  ): Promise<Doctor[]> {
    const params = new URLSearchParams();
    if (opts?.specialization) params.set('specialization', opts.specialization);
    if (opts?.search)         params.set('search', opts.search);
    const qs = params.toString() ? `?${params.toString()}` : '';

    const res = await fetchGetWithRetry(`${API_BASE_URL}/doctors${qs}`, signal);
    return unwrap<Doctor[]>(res);
  },

  // ── Slot Waktu (Slots) ─────────────────────────────────────────────────────────────────

  async getSlots(doctorId: number, dateStr: string, signal?: AbortSignal): Promise<SlotResponse> {
    const res = await fetchGetWithRetry(
      `${API_BASE_URL}/doctors/${doctorId}/slots?date=${encodeURIComponent(dateStr)}`,
      signal
    );

    if (res.status === 404) {
      const json = await res.json().catch(() => ({ message: 'Dokter tidak praktik pada hari ini' })) as { message?: string };
      throw makeError(404, json.message ?? 'Dokter tidak praktik pada hari ini');
    }

    return unwrap<SlotResponse>(res);
  },

  // ── Pembuatan Janji Temu (Create appointment) — TANPA automatic retry ───────────────────────────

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
        throw makeError(422, json.message ?? 'Validasi gagal', { errors: json.errors ?? {} });
      }

      return unwrap<AppointmentSuccessResponse>(res);
    } catch (err: unknown) {
      const e = err as ApiError;
      if (e.status !== undefined) throw e;
      throw makeError(503, 'Gagal menghubungkan ke server API', { isNetworkError: true });
    }
  },

};
