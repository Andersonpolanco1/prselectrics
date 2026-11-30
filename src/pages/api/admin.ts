import type { APIRoute } from 'astro';
import { almacenListo, leer, guardar, agregar, leerVarios, permitir } from '../../lib/almacen';
import { json, texto, ip, esAdmin, aleatorio, ESTADOS } from '../../lib/util';
export const prerender = false;

// Panel del dueño. Todo requiere el encabezado x-admin con ADMIN_TOKEN.
export const POST: APIRoute = async ({ request }) => {
  if (!almacenListo()) return json({ error: 'no disponible' }, 503);
  if (!(await permitir('adm:' + ip(request), 60, 600))) return json({ error: 'demasiados intentos' }, 429);
  if (!esAdmin(request)) return json({ error: 'no autorizado' }, 401);
  let b: any;
  try { b = await request.json(); } catch { return json({ error: 'formato' }, 400); }
  switch (b.accion) {
    case 'listar': {
      const [solicitudes, resenas] = await Promise.all([leerVarios('sol:', 'sols', 150), leerVarios('res:', 'ress', 150)]);
      return json({ solicitudes, resenas });
    }
    case 'estado': {
      const s = await leer('sol:' + texto(b.codigo, 8));
      if (!s || !(ESTADOS as readonly string[]).includes(b.estado)) return json({ error: 'datos' }, 400);
      Object.assign(s, { estado: b.estado, actualizada: new Date().toISOString(), nota: b.nota !== undefined ? texto(b.nota, 300) : s.nota });
      await guardar('sol:' + s.codigo, s);
      return json({ ok: true, solicitud: s });
    }
    case 'invitar': { // enlace único de reseña: del cliente de una solicitud, o suelto (nombre + servicio)
      const s = b.codigo ? await leer('sol:' + texto(b.codigo, 8)) : null;
      const nombre = s ? String(s.nombre).split(' ')[0] : texto(b.nombre, 40), servicio = s ? s.servicios.join(', ').slice(0, 120) : texto(b.servicio, 120);
      if (nombre.length < 2) return json({ error: 'falta el nombre' }, 400);
      if (s?.invitacion) return json({ token: s.invitacion, nombre, servicio });
      const token = aleatorio(12);
      await guardar('inv:' + token, { token, nombre, servicio, usada: false, creada: new Date().toISOString(), solicitud: s?.codigo ?? '' });
      await agregar('invs', token);
      if (s) { s.invitacion = token; await guardar('sol:' + s.codigo, s); }
      return json({ token, nombre, servicio });
    }
    case 'moderar': {
      const r = await leer('res:' + texto(b.id, 10));
      if (!r || !['aprobada', 'oculta', 'pendiente'].includes(b.estado)) return json({ error: 'datos' }, 400);
      r.estado = b.estado;
      await guardar('res:' + r.id, r);
      return json({ ok: true });
    }
  }
  return json({ error: 'acción desconocida' }, 400);
};
