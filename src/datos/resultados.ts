// ⚠ Mientras PROVISIONAL sea true: la web lleva «noindex» (no sale en Google) y el build lo avisa.
// Antes de publicar: confirmar con el dueño fotos, horario, zonas y cuenta de Cal.com, y poner PROVISIONAL = false.
export const PROVISIONAL = true;

// ⚠ PROVISIONAL: estas cifras están INVENTADAS (no son del cliente). Se muestran en la portada con contador animado.
// Antes de publicar: pedirle los números reales al dueño y corregirlos aquí.
export const RESULTADOS = {
  servicios: 600, // servicios realizados (suma de las categorías)
  clientes: 400, // clientes atendidos
  climatizacion: 320, // servicios de climatización
  electricidad: 180, // servicios de electricidad
};

if (PROVISIONAL) {
  console.warn('\n⚠  PRS Electrics: el sitio sigue en modo PROVISIONAL (noindex). Ver src/datos/resultados.ts antes de publicar.\n');
}
