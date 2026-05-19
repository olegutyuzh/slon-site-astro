/**
 * Netlify Function: POST /.netlify/functions/light-candle
 *
 * Приймає { name?: string }, пише в БД, повертає оновлений лічильник.
 * Тут показано приклад із Supabase, але аналогічно працює з:
 * Turso, Neon, Upstash Redis, навіть Google Sheets через API.
 */

import type { Handler } from '@netlify/functions';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_KEY!  // serverless-only, не клієнтський
);

export const handler: Handler = async (event) => {
  // Тільки POST
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method not allowed' };
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const name = typeof body.name === 'string' ? body.name.slice(0, 80) : null;

    // 1. Базовий захист від спаму — rate limit по IP
    const ip = event.headers['x-forwarded-for']?.split(',')[0] || 'unknown';
    const oneMinuteAgo = new Date(Date.now() - 60_000).toISOString();

    const { count: recentFromIP } = await supabase
      .from('candles')
      .select('*', { count: 'exact', head: true })
      .eq('ip', ip)
      .gte('created_at', oneMinuteAgo);

    if (recentFromIP && recentFromIP >= 3) {
      return {
        statusCode: 429,
        body: JSON.stringify({ error: 'Too many candles. Please wait.' }),
      };
    }

    // 2. Запис у БД
    const { error: insertError } = await supabase
      .from('candles')
      .insert({ name, ip });

    if (insertError) throw insertError;

    // 3. Повертаємо актуальну загальну кількість
    const { count: total } = await supabase
      .from('candles')
      .select('*', { count: 'exact', head: true });

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ total: total ?? 0 }),
    };
  } catch (e) {
    console.error(e);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Internal error' }),
    };
  }
};
