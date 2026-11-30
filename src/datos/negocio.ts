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
  // POR CONFIRMAR: otras redes. Solo se muestran si se llenan (enlace completo).
  facebook: '',
  // Clientes y servicios realizados: ver src/datos/resultados.ts (provisionales).
  anosDeExperiencia: 0,
  // Fotos reales tomadas de su Instagram (POR CONFIRMAR: que el dueño autorice usarlas en la web).
  // cada una enlaza a su reel original.
  fotos: [
    { src: '/img/trabajos/vacio-azotea.webp', cat: 'Climatización', titulo: 'Vacío del sistema en azotea', enlace: 'https://www.instagram.com/reel/De-iwksR77m/' },
    { src: '/img/trabajos/inverter.webp', cat: 'Climatización', titulo: 'Aire inverter con manómetro digital', enlace: 'https://www.instagram.com/reel/Deh2pavsFdh/' },
    { src: '/img/trabajos/tarjeta.webp', cat: 'Climatización', titulo: 'Diagnóstico de la tarjeta electrónica', enlace: 'https://www.instagram.com/reel/DehceHgBubJ/' },
    { src: '/img/trabajos/panel.webp', cat: 'Electricidad', titulo: 'Revisión de breakers y cableado', enlace: 'https://www.instagram.com/reel/DczBE_9xe3D/' },
    { src: '/img/trabajos/manometros.webp', cat: 'Climatización', titulo: 'Carga y medición con equipo profesional', enlace: NEGOCIO_IG },
    { src: '/img/trabajos/calentador.webp', cat: 'Agua y gas', titulo: 'Calentador instalado con su breaker', enlace: NEGOCIO_IG },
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
