/**
 * EquiMatch AU - API Client
 * Shared across web and mobile
 */

import type { BuyerProfile, HorseListing, MatchResult, SearchFilters } from "../types";

const getBaseUrl = () =>
  typeof window !== "undefined"
    ? (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000")
    : (process.env.API_URL ?? "http://localhost:8000");

async function fetchApi<T>(
  path: string,
  options: RequestInit & { token?: string } = {}
): Promise<T> {
  const { token, ...init } = options;
  const url = `${getBaseUrl()}${path}`;
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(init.headers as Record<string, string>),
  };
  if (token) {
    (headers as Record<string, string>)["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(url, { ...init, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error((err as { detail?: string }).detail ?? res.statusText);
  }
  return res.json() as Promise<T>;
}

export const api = {
  getProfile: (userId: string, token: string) =>
    fetchApi<BuyerProfile>(`/api/profiles/${userId}`, { token }),

  upsertProfile: (data: Partial<BuyerProfile> & { userId: string }, token: string) =>
    fetchApi<BuyerProfile>("/api/profiles", {
      method: "POST",
      body: JSON.stringify(data),
      token,
    }),

  getMatches: (userId: string, limit?: number, token?: string) =>
    fetchApi<MatchResult[]>(`/api/matches?userId=${userId}&limit=${limit ?? 10}`, {
      token: token ?? "",
    }),

  getHorses: (filters?: SearchFilters, token?: string) => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([k, v]) => {
        if (v !== undefined && v !== null)
          params.set(k, Array.isArray(v) ? v.join(",") : String(v));
      });
    }
    return fetchApi<HorseListing[]>(`/api/horses?${params}`, { token: token ?? "" });
  },

  getHorse: (id: string, token?: string) =>
    fetchApi<HorseListing>(`/api/horses/${id}`, { token: token ?? "" }),

  triggerScrape: (token: string) =>
    fetchApi<{ status: string }>("/api/scrape/trigger", { method: "POST", token }),

  getTransportEstimate: (
    fromState: string,
    toState: string,
    token?: string
  ) =>
    fetchApi<{ min: number; max: number; currency: string; notes?: string }>(
      `/api/transport?from=${fromState}&to=${toState}`,
      { token: token ?? "" }
    ),
};
