/**
 * API Integration Layer (Future Backend Hook)
 * -------------------------------------------
 * Currently the presentation demo reads/writes via `DemoDataProvider` (localStorage).
 * When connecting the Express + PostgreSQL + Prisma backend (`backend/`), set
 * `NEXT_PUBLIC_API_URL` (e.g. `http://localhost:5000`) and swap store calls to use
 * these typed REST helpers.
 */

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "";

export const isBackendConfigured = () => Boolean(BASE_URL);

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  if (!BASE_URL) {
    throw new Error("Backend API URL is not configured; using local demo store.");
  }

  const token =
    typeof window !== "undefined" ? window.localStorage.getItem("vc_admin_jwt") : null;

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {}),
    },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `API request failed (${res.status})`);
  }

  return (await res.json()) as T;
}

export const API_ENDPOINTS = {
  courses: "/api/courses",
  categories: "/api/categories",
  questions: "/api/questions",
  attempts: "/api/attempts",
  enquiries: "/api/enquiries",
  aiGenerate: "/api/ai/generate-questions",
  adminLogin: "/api/admin/login",
  adminDashboard: "/api/admin/dashboard",
  adminSettings: "/api/admin/settings",
} as const;
