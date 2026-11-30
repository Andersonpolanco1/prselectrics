import type { APIRoute } from 'astro';
import { almacenListo, guardar, agregar, permitir, env } from '../../lib/almacen';
import { aleatorio, json, texto, ip, avisar, verCodigo } from '../../lib/util';
export const prerender = false;

export const POST: APIRoute = async ({ request, url }) => {
  if (!almacenListo()) return json({ error: 'no disponible' }, 503);
  let b: any;
  try { b = await request.json(); } catch { return json({ error: 'formato' }, 400); }
  if (b.web) return json({ codigo: 'XXXXXXXX' }); // trampa para robots: finge éxito
  if (!(await permitir('sol:' + ip(request), 8, 3600))) return json({ error: 'demasiados intentos' }, 429);
  const nombre = texto(b.nombre, 60), tel = texto(b.telefono, 20).replace(/\D/g, ''), sector = texto(b.sector, 120);
  const servicios = (Array.isArray(b.servicios) ? b.servicios : []).slice(0, 20).map((s: unknown) => texto(s, 100)).filter(Boolean);
  if (nombre.length < 2 || !/^1?\d{10}$/.test(tel) || sector.length < 2 || !servicios.length) return json({ error: 'datos incompletos' }, 400);
  // Nunca el mismo día: la visita es desde mañana (hora de República Dominicana, UTC-4). Una fecha pasada o de hoy se descarta; la solicitud sigue válida.
  const d = new Date(Date.now() - 4 * 3600e3); d.setUTCDate(d.getUTCDate() + 1);
  const fecha = /^\d{4}-\d{2}-\d{2}$/.test(String(b.fecha)) && String(b.fecha) >= d.toISOString().slice(0, 10) ? String(b.fecha) : '';
  const codigo = aleatorio(8);
  const reg = {
    codigo, creada: new Date().toISOString(), actualizada: new Date().toISOString(), estado: 'recibida', nota: '',
    categoria: texto(b.categoria, 40), servicios, tipo: texto(b.tipo, 20), fecha, franja: texto(b.franja, 30),
    sector, referencia: texto(b.referencia, 200), ubicacion: texto(b.ubicacion, 300), nombre, telefono: tel, detalle: texto(b.detalle, 800), invitacion: '',
  };
  await guardar('sol:' + codigo, reg);
  await agregar('sols', codigo);
  const base = env('SITE_URL') ?? url.origin;
  await avisar(`🔔 Nueva solicitud ${verCodigo(codigo)}\n${nombre} · ${tel}\n${servicios.join(', ')}\n${sector}${reg.fecha ? `\nDía: ${reg.fecha} (${reg.franja})` : ''}\nPanel: ${base}/admin`);
  return json({ codigo });
};
