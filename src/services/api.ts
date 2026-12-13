import type { Field, PredictionResponse } from '@/types';
import { DEMO_FIELDS, DEMO_NDVI_TREND, DEMO_OVERVIEW } from '@/data/demoData';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '';
const TIMEOUT_MS = 8000;

// Proposed Flask ML backend endpoints:
//   POST /predict         -> PredictionResponse
//   GET  /fields          -> Field[]
//   GET  /analytics       -> analytics payload
//   POST /analyze-image   -> PredictionResponse (multispectral reference)

async function request<T>(path: string, init?: RequestInit): Promise<T | null> {
  if (!API_BASE_URL) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      ...init,
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null; // backend unavailable — callers fall back to demo data
  } finally {
    clearTimeout(timer);
  }
}

export async function getFields(): Promise<{ data: Field[]; source: 'api' | 'demo' }> {
  const data = await request<Field[]>('/fields');
  return data ? { data, source: 'api' } : { data: DEMO_FIELDS, source: 'demo' };
}

export async function getAnalytics(): Promise<{ data: typeof DEMO_OVERVIEW & { ndviTrend: typeof DEMO_NDVI_TREND }; source: 'api' | 'demo' }> {
  const data = await request<typeof DEMO_OVERVIEW & { ndviTrend: typeof DEMO_NDVI_TREND }>('/analytics');
  return data
    ? { data: { ...data, ndviTrend: data.ndviTrend ?? DEMO_NDVI_TREND }, source: 'api' }
    : { data: { ...DEMO_OVERVIEW, ndviTrend: DEMO_NDVI_TREND }, source: 'demo' };
}

export async function predict(payload: Record<string, unknown>): Promise<PredictionResponse | null> {
  return request<PredictionResponse>('/predict', { method: 'POST', body: JSON.stringify(payload) });
}

export async function analyzeImage(
  payload: Record<string, unknown>
): Promise<PredictionResponse | null> {
  return request<PredictionResponse>('/analyze-image', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
