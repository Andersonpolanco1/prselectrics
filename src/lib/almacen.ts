// Almacén de datos: Redis por REST (Upstash, desde Vercel Marketplace). En desarrollo, sin variables, usa memoria.
// En producción sin variables NO guarda nada y las APIs responden 503: el formulario sigue funcionando solo por WhatsApp.
export const env = (k: string): string | undefined => process.env[k] ?? (import.meta.env as Record<string, string | undefined>)[k];

const URL_ = () => env('KV_REST_API_URL') ?? env('UPSTASH_REDIS_REST_URL');
const TOKEN_ = () => env('KV_REST_API_TOKEN') ?? env('UPSTASH_REDIS_REST_TOKEN');
export const almacenListo = () => Boolean(URL_() && TOKEN_()) || !import.meta.env.PROD;

type Arg = string | number;
const mem: { kv: Map<string, string>; ls: Map<string, string[]> } = ((globalThis as any).__prs ??= { kv: new Map(), ls: new Map() });

async function cmd(...a: Arg[]): Promise<any> {
  if (URL_() && TOKEN_()) {
    const r = await fetch(URL_()!, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN_()}` }, body: JSON.stringify(a), signal: AbortSignal.timeout(6000) });
    const j = await r.json();
    if (!r.ok || j.error) throw new Error(j.error ?? 'almacen');
    return j.result;
  }
  const [c, k, ...r] = a as [string, string, ...Arg[]];
  switch (c) {
    case 'GET': return mem.kv.get(k) ?? null;
    case 'SET': mem.kv.set(k, String(r[0])); return 'OK';
    case 'MGET': return a.slice(1).map((x) => mem.kv.get(String(x)) ?? null);
    case 'LPUSH': { const l = mem.ls.get(k) ?? []; l.unshift(String(r[0])); mem.ls.set(k, l); return l.length; }
    case 'LRANGE': return (mem.ls.get(k) ?? []).slice(Number(r[0]), Number(r[1]) + 1);
    case 'INCR': { const n = Number(mem.kv.get(k) ?? 0) + 1; mem.kv.set(k, String(n)); return n; }
    case 'EXPIRE': return 1;
  }
}

export const leer = async <T = any>(k: string): Promise<T | null> => { const v = await cmd('GET', k); return v ? JSON.parse(v) : null; };
export const guardar = (k: string, v: unknown) => cmd('SET', k, JSON.stringify(v));
export const agregar = (lista: string, v: string) => cmd('LPUSH', lista, v);
export const ids = async (lista: string, max = 300): Promise<string[]> => (await cmd('LRANGE', lista, 0, max - 1)) ?? [];
export const leerVarios = async <T = any>(prefijo: string, lista: string, max = 300): Promise<T[]> => {
  const claves = (await ids(lista, max)).map((i) => prefijo + i);
  if (!claves.length) return [];
  const r: (string | null)[] = await cmd('MGET', ...claves);
  return r.filter(Boolean).map((x) => JSON.parse(x!));
};
// Límite de intentos por clave (IP + acción): true si aún puede.
export async function permitir(clave: string, max: number, segundos: number) {
  const n = await cmd('INCR', 'rl:' + clave);
  if (n === 1) await cmd('EXPIRE', 'rl:' + clave, segundos);
  return n <= max;
}
