// Promociones de la web. Hoy está VACÍA a propósito: en sus 300 publicaciones (mayo de 2022 a noviembre de 2026) el dueño no publica
// descuentos, combos ni ofertas con fecha. Lo que repite es: precios fijos publicados, chequeo de RD$1,000 (gratis si repara) y
// «si no te gusta / no resuelvo, no pagas». Cuando haya una promoción real, se agrega aquí y aparece sola en la portada;
// si tiene `hasta`, se oculta sola al vencer (también en el navegador, sin volver a publicar).
//
// Ejemplo:
//   { etiqueta: 'Solo diciembre', titulo: 'Mudanza de tu aire', texto: 'Desinstalación, instalación y mantenimiento en un solo precio.',
//     hasta: '2026-12-31', detalle: 'Quiero la promoción de mudanza de mi aire.' }
export type Promocion = { etiqueta?: string; titulo: string; texto: string; hasta?: string; detalle: string };

export const PROMOCIONES: Promocion[] = [];
