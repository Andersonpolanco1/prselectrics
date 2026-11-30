import type { APIRoute } from 'astro';
import { almacenListo, leer, guardar, agregar, permitir, env } from '../../lib/almacen';
import { aleatorio, json, texto, ip, avisar } from '../../lib/util';
export const prerender = false;

// GET ?t=TOKEN → datos de la invitación (para precargar el formulario). POST → la reseña queda PENDIENTE hasta que el dueño la apruebe.
export const GET: APIRoute = async ({ request, url }) => {
  if (!almacenListo()) return json({ error: 'no disponible' }, 503);
  if (!(await permitir('rg:' + ip(request), 40, 600))) return json({ error: 'demasiados intentos' }, 429);
  const inv = await leer('inv:' + texto(url.searchParams.get('t'), 20));
  if (!inv) return json({ valida: false });
  return json({ valida: !inv.usada, usada: inv.usada, nombre: inv.nombre, servicio: inv.servicio });
};

export const POST: APIRoute = async ({ request, url }) => {
  if (!almacenListo()) return json({ error: 'no disponible' }, 503);
  let b: any;
  try { b = await request.json(); } catch { return json({ error: 'formato' }, 400); }
  if (b.web) return json({ ok: true });
  if (!(await permitir('rp:' + ip(request), 6, 3600))) return json({ error: 'demasiados intentos' }, 429);
  const t = texto(b.t, 20), inv = await leer('inv:' + t);
  if (!inv || inv.usada) return json({ error: 'enlace no válido o ya usado' }, 400);
  const estrellas = Math.round(Number(b.estrellas)), cuerpo = texto(b.texto, 700), nombre = texto(b.nombre, 40);
  if (!(estrellas >= 1 && estrellas <= 5) || cuerpo.length < 20 || nombre.length < 2) return json({ error: 'datos incompletos' }, 400);
  const id = aleatorio(10);
  await guardar('res:' + id, { id, estado: 'pendiente', estrellas, texto: cuerpo, nombre, ciudad: texto(b.ciudad, 60), servicio: inv.servicio, verificada: true, fecha: new Date().toISOString() });
  await agregar('ress', id);
  await guardar('inv:' + t, { ...inv, usada: true });
  await avisar(`⭐ Nueva reseña (${estrellas}/5) de ${nombre}, pendiente de aprobar:\n«${cuerpo.slice(0, 200)}»\nPanel: ${env('SITE_URL') ?? url.origin}/admin`);
  return json({ ok: true });
};
