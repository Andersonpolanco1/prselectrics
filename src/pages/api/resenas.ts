import type { APIRoute } from 'astro';
import { almacenListo, leerVarios } from '../../lib/almacen';
import { json } from '../../lib/util';
export const prerender = false;

// Público: solo reseñas APROBADAS por el dueño (el dueño no puede editar su texto).
export const GET: APIRoute = async () => {
  if (!almacenListo()) return json({ resenas: [] }, 200, { 'cache-control': 'public, s-maxage=60' });
  const todas = await leerVarios('res:', 'ress', 200);
  const resenas = todas.filter((r) => r.estado === 'aprobada').map(({ estrellas, texto, nombre, ciudad, servicio, fecha, verificada }) => ({ estrellas, texto, nombre, ciudad, servicio, fecha, verificada }));
  return json({ resenas }, 200, { 'cache-control': 'public, s-maxage=60, stale-while-revalidate=300' });
};
