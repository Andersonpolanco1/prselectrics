import { timingSafeEqual, randomBytes } from 'node:crypto';
import { env } from './almacen';

const ALFA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // sin 0/O/1/I/L para que se pueda dictar
export const aleatorio = (n: number) => [...randomBytes(n)].map((b) => ALFA[b % ALFA.length]).join('');
export const verCodigo = (c: string) => `PRS-${c.slice(0, 4)}-${c.slice(4)}`;
export const limpiarCodigo = (c: string) => c.toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^PRS/, '').slice(0, 8);

export const texto = (v: unknown, max: number) => String(v ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max);
export const json = (data: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra } });
export const ip = (r: Request) => (r.headers.get('x-forwarded-for') ?? 'local').split(',')[0].trim();

export const esAdmin = (r: Request) => {
  const t = env('ADMIN_TOKEN');
  const dado = r.headers.get('x-admin') ?? '';
  if (!t || t.length < 8) return false;
  const a = Buffer.from(dado), b = Buffer.from(t);
  return a.length === b.length && timingSafeEqual(a, b);
};

// Aviso al dueño por Telegram (opcional: TELEGRAM_BOT_TOKEN y TELEGRAM_CHAT_ID). Nunca rompe la solicitud.
export async function avisar(mensaje: string) {
  const t = env('TELEGRAM_BOT_TOKEN'), c = env('TELEGRAM_CHAT_ID');
  if (!t || !c) return;
  try {
    await fetch(`https://api.telegram.org/bot${t}/sendMessage`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ chat_id: c, text: mensaje, disable_web_page_preview: true }), signal: AbortSignal.timeout(3000) });
  } catch { /* sin aviso */ }
}
export const ESTADOS = ['recibida', 'confirmada', 'en_camino', 'terminada', 'cancelada'] as const;
