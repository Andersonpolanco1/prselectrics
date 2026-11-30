// ⚠ CIFRAS PROVISIONALES: inventadas para ver el diseño con datos que se sienten reales. NO son del cliente.
// Antes de publicar: preguntarle al dueño los números reales, corregirlos aquí y poner PROVISIONAL = false.
// Mientras sea true: la web lleva «noindex» (no sale en Google) y el build lo avisa.
export const PROVISIONAL = true;

export const RESULTADOS = {
  servicios: 600, // servicios realizados (suma de las categorías)
  clientes: 400, // clientes atendidos
  // Servicios realizados por categoría (ids de src/datos/servicios.ts)
  porCategoria: {
    climatizacion: 320,
    electricidad: 180,
    'agua-gas': 70,
    seguridad: 30,
  } as Record<string, number>,
};

if (PROVISIONAL) {
  console.warn('\n⚠  PRS Electrics: las cifras de src/datos/resultados.ts son PROVISIONALES (inventadas). No publicar así.\n');
}
