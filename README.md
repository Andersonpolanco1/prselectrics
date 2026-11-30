# PRS Electrics: web con reserva

Página de una sola pantalla para **PRS Electrics Electricidad & Climatización S.R.L** (@prselectrics). Astro 7 + Tailwind 4, estática.

- `npm run dev` / `npm run build` / `npm run preview`
- **Páginas:** `/` (presentación y servicios; `src/pages/index.astro`) `/precios/` (tarifas; `src/pages/precios.astro`) y `/escuelita/` (causas de fallas, instalación bien hecha y consejos; `src/pages/escuelita.astro`, contenido en `src/datos/escuelita.ts`). Los botones de la escuelita llevan al formulario de la portada con `?servicio=…&detalle=…`. El encabezado, el pie y la barra móvil son componentes compartidos (`src/components/Encabezado.astro`, `Pie.astro`) y los comportamientos comunes están en `src/scripts/comun.ts`. Una página nueva usa esos tres y listo.
- Todo lo del cliente está en `src/datos/negocio.ts`; los servicios en `src/datos/servicios.ts`.
- **La reserva** es un formulario que arma el mensaje y abre WhatsApp (`wa.me/18098773377`) con los datos escritos. Sin servidor ni mensualidad.
- **Logo: solo sobre superficies blancas.** El archivo original trae fondo blanco y su recorte a transparente no quedó limpio (bordes con ruido de JPG), así que se usa en el encabezado, la tarjeta de la portada y la caja blanca del pie. Para ponerlo en otro fondo hace falta el archivo vectorial (SVG/AI) del cliente.
- Colores del logo: azul `#0d4c93`, amarillo `#ffc60b` (en `src/styles/global.css`).

Sin local físico: atienden en todo el país (`zona: 'Todo el país'`). Confirmar si hay zonas con recargo por traslado o tiempos de espera distintos.

## Por confirmar con el cliente (no vienen de Instagram)

- [ ] **Mapa para elegir la ubicación** (formulario de cotización): usa **Leaflet + OpenStreetMap**, que no necesita claves ni facturación. El mapa interactivo de Google exige una clave con facturación; si el cliente la quiere, se cambia solo ese bloque del script de `index.astro`. Dos usos de servicios gratuitos de OpenStreetMap: los mosaicos (`tile.openstreetmap.org`) y la búsqueda de lugares (`nominatim.openstreetmap.org`). Su política permite un uso ligero con atribución (ya visible en el mapa); si el sitio llega a tener mucho tráfico, conviene un proveedor de mosaicos y de búsqueda propio. La ubicación elegida llega por WhatsApp con enlaces de **Google Maps, Apple Maps y Waze** y las coordenadas en texto, para que abra en cualquier app. Si el cliente pega un enlace corto de Google Maps (maps.app.goo.gl), va tal cual porque el navegador no puede resolverlo.

- [ ] **Selector de síntomas** (La escuelita): cada categoría arranca con su primer síntoma seleccionado y las causas cambian con transición suave. Los síntomas y causas de **calentadores, electricidad, inversores y agua/gas** son conocimiento técnico general escrito por mí (no del dueño): revisarlos con él. Los marcados como urgentes (`urgente` en `src/datos/escuelita.ts`) muestran un aviso de seguridad y «Llamar ahora».
- [ ] **La escuelita por categorías** (`src/datos/escuelita.ts`): el contenido propio del dueño en Instagram es casi todo de aires; para calentadores solo hay su lista (filtro, válvulas, tubería, mangueras, piezas inoxidables). Lo de **electricidad, inversores y agua/gas es consejo general** (marcado `origen: 'general'` en el archivo, incluidas las indicaciones de seguridad ante olor a gas o breakers que se disparan): que el dueño lo revise y lo ajuste antes de publicar.
- [ ] **Servicios del formulario** (`CATEGORIAS_FORM` en `src/datos/servicios.ts`): cada servicio exacto es una opción propia y se pueden combinar. Salen de sus tarifas y de su Instagram; los de **seguridad y acceso** no tienen ningún trabajo publicado: confirmar si los ofrece.

- [ ] **Lema «cinta negra»:** sus 4 publicaciones con más «me gusta» (2,012; 1,017; 794 y 559) usan «Somos cinta negra», así que es la jerga con más alcance de su audiencia. Está en la píldora de la portada, en una banda propia («La escuelita de PRS», con sus criterios de instalación bien hecha y enlaces a sus reels), en el titular del cierre y en el pie. Es una afirmación del propio dueño: confirmar que quiere usarla así. No se usan «los mejores del país», «los más odiados» ni «puya frito».

- [ ] **Llamadas:** los botones «Llamar» usan el mismo 809-877-3377 de WhatsApp. Confirmar que atiende llamadas ahí (o poner otro en `telefono` de `negocio.ts`). La web no promete tiempos de respuesta.

- [ ] **Promociones:** en 300 publicaciones (2022-2026) el dueño no publica descuentos ni ofertas con fecha, así que la sección está vacía (`src/datos/promociones.ts`) y no se ve. Ideas a proponerle: «mudanza de aire» (desinstalar + instalar + mantener; en enero de 2024 lo publicó a RD$5,500, precio viejo) y mantener visible el chequeo de RD$1,000. Una rifa de septiembre de 2026 fue solo para seguidores.
- [ ] **Equipos en venta** (`src/datos/equipos.ts`): salen de sus reels y de un flyer de 2022 (aire Milexus inverter de 12,000 BTU a RD$27,000 con instalación básica; precio viejo, no se publica). Confirmar catálogo, marcas y disponibilidad.
- [ ] **Herramientas:** la calculadora de BTU usa 600 BTU por m² más ajustes (regla de uso general); el consumo usa EER 10 (convencional) y 14 (inverter). Son orientativos. El chequeo de RD$1,000 es de 2024-2025: confirmar vigencia.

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

## Plataforma: reservas, seguimiento y reseñas verificadas

Además de la web, hay un pequeño servidor (rutas `/api/*`, Astro + adaptador de Vercel):

- **Reserva:** el formulario guarda la solicitud, genera un código (`PRS-XXXX-XXXX`) y abre WhatsApp con el mensaje y el código. Si el servidor no responde, sigue funcionando solo por WhatsApp.
- **Seguimiento** (`/seguimiento`): el cliente ve el estado con su código (recibida → confirmada → en camino → terminada). Solo expone estado, primer nombre y servicios.
- **Reseñas verificadas** (`/resena?t=…`): solo se escriben con un enlace único (un solo uso) que el dueño envía al terminar el servicio. El dueño solo puede **publicar u ocultar**, nunca editar. Se muestran en la portada con «Servicio verificado»; sin reseñas aprobadas la sección no aparece.
- **Panel del dueño** (`/admin`, pensado para el celular): solicitudes con acciones (WhatsApp, confirmar, en camino, terminado, pedir reseña), moderar reseñas y crear enlaces de reseña sueltos.

### Configuración en Vercel (una sola vez)

1. **Storage → Create → Upstash Redis** y conectarlo al proyecto (crea `KV_REST_API_URL` y `KV_REST_API_TOKEN`).
2. **Settings → Environment Variables:** `ADMIN_TOKEN` = una clave larga (mínimo 8 caracteres; es la del panel). Opcional: `SITE_URL` (p. ej. `https://prselectrics.com`) y, para avisos al celular del dueño, `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` (bot creado con @BotFather).
3. Redeploy. Sin Redis conectado, las APIs responden 503 y la web sigue funcionando solo con WhatsApp.

En desarrollo se usa memoria (se pierde al reiniciar) y `ADMIN_TOKEN` se lee de `.env` (ignorado por git).

### Por confirmar con el dueño
- **Garantía:** el texto ahora dice «garantía de satisfacción, condiciones al confirmar». Si de verdad devuelven el dinero, decirlo y definir las condiciones.
- **Chequeo RD$ 1,000:** viene de flyers de 2024–2025; confirmar que sigue vigente.

## Precios por servicio (listo para crecer)

`/precios` se arma sola desde `CATEGORIAS_PRECIOS` en `src/datos/precios.ts`. Hoy el cliente **solo publica tarifas de aires acondicionados** (Instagram, 2022-2026), así que las otras tres categorías (electricidad, agua y gas, seguridad) muestran «se cotiza según tu caso» y los factores que definen el precio, sin cifras inventadas.

Para publicar tarifas de otro servicio: en su categoría pasar `publicado: true`, llenar `fecha`, `alcance` y `bloques` (tipos `lista`, `tarjetas` o `tabla`) y, si quiere, `destacado` (como el chequeo). No hay que tocar la página. `/precios/#electricidad` abre directamente esa categoría.
