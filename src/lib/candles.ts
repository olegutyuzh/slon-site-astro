/**
 * Клієнт для роботи зі свічками памʼяті.
 * Звертається до Netlify Functions, які пишуть у БД (Supabase / Turso).
 */

export interface CandleResponse {
  total: number;
  recent?: Array<{ name: string | null; createdAt: string }>;
}

const API_BASE = '/.netlify/functions';

/**
 * Запалити нову свічку. Опційно з іменем.
 */
export async function lightCandle(name: string | null): Promise<CandleResponse> {
  const response = await fetch(`${API_BASE}/light-candle`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });

  if (!response.ok) {
    throw new Error(`Failed to light candle: ${response.status}`);
  }

  return response.json();
}

/**
 * Отримати поточну кількість свічок.
 */
export async function getCandleCount(): Promise<number> {
  const response = await fetch(`${API_BASE}/get-candles`);
  if (!response.ok) return 0;
  const data: CandleResponse = await response.json();
  return data.total;
}
