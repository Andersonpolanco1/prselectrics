import type { APIRoute } from 'astro';
import { almacenListo, leer, permitir } from '../../lib/almacen';
import { json, ip, limpiarCodigo, verCodigo } from '../../lib/util';
export const prerender = false;

// Público: solo estado y datos mínimos de quien tenga el código (no expone teléfono ni dirección).
export const GET: APIRoute = async ({ request, url }) => {
  if (!almacenListo()) return json({ error: 'no disponible' }, 503);
  if (!(await permitir('seg:' + ip(request), 40, 600))) return json({ error: 'demasiados intentos' }, 429);
  const c = limpiarCodigo(url.searchParams.get('c') ?? '');
  const s = c.length === 8 ? await leer('sol:' + c) : null;
  if (!s) return json({ error: 'no encontrada' }, 404);
  return json({ codigo: verCodigo(c), estado: s.estado, nombre: String(s.nombre).split(' ')[0], servicios: s.servicios, fecha: s.fecha, franja: s.franja, creada: s.creada, actualizada: s.actualizada, nota: s.nota, resena: s.estado === 'terminada' ? s.invitacion : '' });
};
