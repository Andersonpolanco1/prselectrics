import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

// Sitio estático; solo /api/* corre en el servidor (solicitudes, seguimiento, reseñas y panel).
export default defineConfig({
  adapter: vercel(),
  vite: { plugins: [tailwindcss()] },
});
