# PRS Electrics: web con reserva

Página de una sola pantalla para **PRS Electrics Electricidad & Climatización S.R.L** (@prselectrics). Astro 7 + Tailwind 4, estática.

- `npm run dev` / `npm run build` / `npm run preview`
- Todo lo del cliente está en `src/datos/negocio.ts`; los servicios en `src/datos/servicios.ts`.
- **La reserva** es un formulario que arma el mensaje y abre WhatsApp (`wa.me/18098773377`) con los datos escritos. Sin servidor ni mensualidad.
- Colores del logo: azul `#0d4c93`, amarillo `#ffc60b` (en `src/styles/global.css`).

Sin local físico: atienden en todo el país (`zona: 'Todo el país'`). Confirmar si hay zonas con recargo por traslado o tiempos de espera distintos.

## Por confirmar con el cliente (no vienen de Instagram)

- [ ] Teléfono de llamadas, correo, dirección (no tienen local físico) y horario (`negocio.ts`: se muestran solo si se llenan).
- [ ] Confirmar que 18098773377 es el WhatsApp que quieren para reservas (sale del enlace wa.link de su bio).
- [ ] Fotos reales de trabajos (antes y después) → `negocio.fotos`.
- [ ] Años de experiencia, garantía, marcas que atienden y licencia/certificación: **no se afirma nada hasta que lo confirmen.**
- [ ] Revisar que los ítems de cada servicio (`servicios.ts`) sean los que realmente ofrecen.
- [ ] Dominio, y publicar (Cloudflare Pages).
- [ ] Texto de privacidad si se agregan analíticas o formulario con servidor.
