// Todo lo que cambia de un cliente a otro vive aquí. Lo marcado «POR CONFIRMAR» no viene del perfil
// de Instagram y hay que preguntárselo al dueño antes de publicar.
const NEGOCIO_IG = 'https://www.instagram.com/prselectrics/';
export const NEGOCIO = {
  nombre: 'PRS Electrics',
  nombreLegal: 'PRS Electrics Electricidad & Climatización S.R.L',
  lema: 'Electricidad y climatización',
  // WhatsApp: sacado del enlace de su bio (wa.link/semk7d). Formato internacional, sin + ni espacios.
  whatsapp: '18098773377',
  // POR CONFIRMAR: teléfono para llamadas (puede ser el mismo), correo, dirección, zona y horario.
  telefono: '',
  correo: '',
  zona: 'Todo el país', // Sin local físico: atienden en toda República Dominicana.
  horario: '', // p. ej. «Lunes a sábado, 8:00 a. m. a 6:00 p. m.»
  instagram: 'https://www.instagram.com/prselectrics/',
  instagramUsuario: '@prselectrics',
  // Dato real leído de la API de Meta el 2026-12-01 (5,850 seguidores y 322 publicaciones). Se muestra redondeado hacia abajo; actualizar de vez en cuando.
  instagramSeguidores: 5800,
  // POR CONFIRMAR: otras redes. Solo se muestran si se llenan (enlace completo).
  facebook: '',
  // Clientes y servicios realizados: ver src/datos/resultados.ts (provisionales).
  anosDeExperiencia: 0,
  // Fotos reales tomadas de su Instagram (POR CONFIRMAR: que el dueño autorice usarlas en la web).
  // cada una enlaza a su reel original.
  fotos: [
    { src: '/img/trabajos/vacio-azotea.webp', cat: 'Climatización', titulo: 'Vacío del sistema en azotea', enlace: 'https://www.instagram.com/reel/De-iwksR77m/' },
    { src: '/img/trabajos/inverter.webp', cat: 'Climatización', titulo: 'Aire inverter con manómetro digital', enlace: 'https://www.instagram.com/reel/Deh2pavsFdh/' },
    { src: '/img/trabajos/instalacion-calentador.webp', cat: 'Agua y gas', titulo: 'Lo que debe tener una buena instalación', enlace: 'https://www.instagram.com/reel/DehceHgBubJ/' },
    { src: '/img/trabajos/panel.webp', cat: 'Electricidad', titulo: 'Revisión de breakers y cableado', enlace: 'https://www.instagram.com/reel/DczBE_9xe3D/' },
    { src: '/img/trabajos/inversor.webp', cat: 'Electricidad', titulo: 'Respaldo con inversor y baterías', enlace: 'https://www.instagram.com/reel/DfKpSOEsmdg/' },
    { src: '/img/trabajos/calentador.webp', cat: 'Agua y gas', titulo: 'Calentador instalado con su breaker', enlace: 'https://www.instagram.com/reel/DfaP-6TPCKJ/' },
  ],
};

export const enlaceWhatsApp = (texto = '') =>
  `https://wa.me/${NEGOCIO.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;

// Número para llamadas: el de WhatsApp, salvo que el negocio dé otro (campo `telefono`). POR CONFIRMAR que reciben llamadas ahí.
export const telefonoLlamada = () => '+' + (NEGOCIO.telefono ? NEGOCIO.telefono.replace(/\D/g, '') : NEGOCIO.whatsapp);
export const telefonoVisible = () => {
  const d = (NEGOCIO.telefono ? NEGOCIO.telefono.replace(/\D/g, '') : NEGOCIO.whatsapp).replace(/^1(?=\d{10}$)/, '');
  return `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`;
};

// ---------- Reservas (Cal.com) ----------
// POR CONFIRMAR: crear la cuenta en cal.com y un tipo de evento por categoría; aquí solo van el usuario y el «slug» de cada evento.
// Mientras CAL_USUARIO esté vacío, /reservar/ muestra el aviso y el WhatsApp en lugar del calendario.
export const CAL_USUARIO = 'prselectrics';
// Un evento por categoría en Cal.com (slug = parte final de la URL). Si una categoría no tiene evento, /reservar/ ofrece WhatsApp en su lugar.
export const CAL_EVENTOS: Record<string, string> = {
  climatizacion: 'visita-climatizacion',
  electricidad: 'visita-electricidad',
  'agua-gas': 'visita-agua-y-gas',
  seguridad: 'visita-seguridad-y-acceso',
};
export const CAL_EVENTO_GENERAL = ''; // evento «visita técnica» general (p. ej. 'visita-tecnica'); vacío = sin evento general

// ---------- Acciones: un solo lugar para los textos y destinos que se repiten ----------
type Contexto = { categoria?: string; servicio?: string; detalle?: string };

// Destino de «Reservar visita»: lleva el contexto (qué servicio mirabas) a /reservar/ para llegar con el evento ya elegido.
export const urlReservar = ({ categoria, servicio, detalle }: Contexto = {}) => {
  const q = new URLSearchParams();
  if (categoria) q.set('categoria', categoria);
  if (servicio) q.set('servicio', servicio);
  if (detalle) q.set('detalle', detalle);
  const s = q.toString();
  return `/reservar/${s ? `?${s}` : ''}`;
};

// Urgencia: una sola plantilla para completar, para que el dueño reciba lo esencial sin preguntar.
export const waUrgencia = enlaceWhatsApp('*URGENCIA*\n\n*Problema:* \n\n*Ciudad y sector:* \n\n*Nombre:* ');
// Duda o consulta: el mensaje cita la página desde donde se escribe.
export const waDuda = (tema: string) => enlaceWhatsApp(`Hola, tengo una duda sobre ${tema}.`);
