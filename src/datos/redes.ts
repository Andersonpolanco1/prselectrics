import { NEGOCIO, enlaceWhatsApp } from './negocio';

// Redes del negocio con su icono (trazos de 24×24). Las que no tienen enlace no se muestran.
export const REDES = [
  { id: 'instagram', nombre: 'Instagram', texto: NEGOCIO.instagramUsuario, enlace: NEGOCIO.instagram,
    icono: ['M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z', 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z', 'M17.5 6.5h.01'] },
  { id: 'facebook', nombre: 'Facebook', texto: 'Facebook', enlace: NEGOCIO.facebook,
    icono: ['M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z'] },
  { id: 'whatsapp', nombre: 'WhatsApp', texto: 'WhatsApp', enlace: enlaceWhatsApp(),
    icono: ['M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.5A8.4 8.4 0 1 1 21 11.5z'] },
].filter((r) => r.enlace);
