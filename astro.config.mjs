import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Sitio 100 % estático. Las reservas las gestiona Cal.com (ver src/datos/negocio.ts).
export default defineConfig({
  redirects: { '/cotizar': '/reservar/' },
  vite: { plugins: [tailwindcss()] },
});
