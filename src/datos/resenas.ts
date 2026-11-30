// Opiniones de clientes reales. Mientras esté vacía, la sección NO aparece. Cada opinión debe ser de un cliente real y con su permiso.
//   { texto: '…', nombre: 'Nombre', detalle: 'Instalación de aire · Distrito Nacional' }
// Si el negocio tiene ficha de Google con reseñas, poner su enlace en ENLACE_GOOGLE para mostrar el botón «Ver todas las reseñas».
export type Resena = { texto: string; nombre: string; detalle: string };
export const RESENAS: Resena[] = [];
export const ENLACE_GOOGLE = '';
