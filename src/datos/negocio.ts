// Todo lo que cambia de un cliente a otro vive aquí. Lo marcado «POR CONFIRMAR» no viene del perfil
// de Instagram y hay que preguntárselo al dueño antes de publicar.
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
  // Cifras de Instagram (@prselectrics, consultadas el 29-nov-2026: 5.836 seguidores, 318 publicaciones). Se redondean hacia abajo.
  seguidores: 5800,
  publicaciones: 300,
  // Solo se muestran si el dueño da el dato real (POR CONFIRMAR). Nada de cifras inventadas.
  clientesAtendidos: 0,
  anosDeExperiencia: 0,
  // Fotos reales de trabajos: { src: '/trabajos/1.jpg', alt: 'Instalación de mini split en…' }. Hasta tener fotos, la sección
  // muestra solo el enlace a Instagram.
  fotos: [] as { src: string; alt: string }[],
  // Reels reales de su Instagram (para la sección de trabajos).
  reels: [
    { titulo: 'Vacío a 250 micrones en minutos', enlace: 'https://www.instagram.com/reel/De-iwksR77m/' },
    { titulo: 'Herramientas de alta gama para un mejor servicio', enlace: 'https://www.instagram.com/reel/Deh2pavsFdh/' },
    { titulo: 'Climatización, calentadores, bombas, filtrado, inversores y electricidad', enlace: 'https://www.instagram.com/reel/DehceHgBubJ/' },
  ],
};

export const enlaceWhatsApp = (texto = '') =>
  `https://wa.me/${NEGOCIO.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;
