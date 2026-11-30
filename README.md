# PRS Electrics: web con reserva

Página de una sola pantalla para **PRS Electrics Electricidad & Climatización S.R.L** (@prselectrics). Astro 7 + Tailwind 4, estática.

- `npm run dev` / `npm run build` / `npm run preview`
- Todo lo del cliente está en `src/datos/negocio.ts`; los servicios en `src/datos/servicios.ts`.
- **La reserva** es un formulario que arma el mensaje y abre WhatsApp (`wa.me/18098773377`) con los datos escritos. Sin servidor ni mensualidad.
- **Logo: solo sobre superficies blancas.** El archivo original trae fondo blanco y su recorte a transparente no quedó limpio (bordes con ruido de JPG), así que se usa en el encabezado, la tarjeta de la portada y la caja blanca del pie. Para ponerlo en otro fondo hace falta el archivo vectorial (SVG/AI) del cliente.
- Colores del logo: azul `#0d4c93`, amarillo `#ffc60b` (en `src/styles/global.css`).

Sin local físico: atienden en todo el país (`zona: 'Todo el país'`). Confirmar si hay zonas con recargo por traslado o tiempos de espera distintos.

## Por confirmar con el cliente (no vienen de Instagram)

- [ ] **Precios** (`src/datos/precios.ts`): salen de sus reels del 4 y 6 de octubre de 2026 (instalación de 12,000 BTU, mantenimiento por capacidad y desinstalación). Confirmar que siguen vigentes; si cambian, se editan solo ahí.
- [ ] **Garantía «si no te gusta, te devolvemos el dinero»**: es palabra del dueño en un reel del 6 de octubre. Confirmar condiciones (plazo, qué cubre) antes de publicarla.
- [ ] **Fotos** (`public/img/hero` y `public/img/trabajos`): son fotos de su Instagram. Confirmar que autoriza usarlas y, mejor, pedirle fotos originales y horizontales de sus trabajos (y una de él o su equipo con uniforme) para el carrusel.
- [ ] Texto del lema «Tu confort es nuestra energía» (sale de sus flyers).

- [ ] **Otras redes** (Facebook, TikTok…): hoy solo están Instagram y WhatsApp. Si tiene más, poner el enlace en `negocio.ts` (`facebook`) y aparecen solas en el menú, el cierre y el pie. Para TikTok u otra, agregarla en `src/datos/redes.ts`.

- [ ] Teléfono de llamadas, correo, dirección (no tienen local físico) y horario (`negocio.ts`: se muestran solo si se llenan).
- [ ] Confirmar que 18098773377 es el WhatsApp que quieren para reservas (sale del enlace wa.link de su bio).
- [ ] Fotos reales de trabajos (antes y después) → `negocio.fotos`.
- [ ] **⚠ Cifras provisionales** (`src/datos/resultados.ts`): servicios realizados (+600), clientes (+400) y servicios por categoría están INVENTADOS para el diseño. Pedirle los reales al dueño, corregirlos y poner `PROVISIONAL = false` (mientras sea true la web lleva `noindex` y el build avisa). Ya no se menciona el número de seguidores.
- [ ] Años de experiencia, garantía, marcas y licencia: no se afirma nada hasta que lo confirmen.
- [ ] Que el dueño revise y tache lo que no hace en `servicios.ts` (4 categorías). Vienen de su bio y sus reels, pero los sub-ítems (p. ej. «Fallas eléctricas y electrónicas del aire», «Revisión de la instalación» de gas, «Para casas, edificios y negocios») no están verificados.
- [ ] Confirmar los pasos de «Cómo funciona» (confirmación por WhatsApp, visita de un técnico) y las respuestas de las preguntas frecuentes.
- [ ] Dominio, y publicar (Cloudflare Pages).
- [ ] Texto de privacidad si se agregan analíticas o formulario con servidor.
