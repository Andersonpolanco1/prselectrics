# PRS Electrics: web con reserva

Sitio web de **PRS Electrics Electricidad & Climatización S.R.L** (@prselectrics). Astro 7 + Tailwind 4, **100 % estático** (sin servidor ni base de datos).

- `npm run dev` / `npm run build` / `npm run preview`
- **Páginas:** `/` (qué hacen y por qué confiar), `/precios/`, `/reservar/` (calendario de Cal.com), `/equipos/`, `/herramientas/` (calculadoras, enlazadas desde Precios y el pie), `/escuelita/` y `/nosotros/`. Encabezado, pie y barra móvil son componentes compartidos (`src/components/`); los comportamientos comunes están en `src/scripts/comun.ts`.
- Todo lo del cliente está en `src/datos/negocio.ts`; los servicios en `src/datos/servicios.ts`.
- **La reserva** la gestiona Cal.com (ver «Reservas» abajo). Sin mensualidad en el plan básico.
- Colores del logo: azul `#0d4c93`, amarillo `#ffc60b` (en `src/styles/global.css`). Tipografía: Archivo (titulares), Source Sans 3 (cuerpo) y JetBrains Mono (precios y datos).
- **Botones y acciones:** un solo sistema (`src/components/Accion.astro`, `Urgencia.astro`; textos y destinos en `src/datos/negocio.ts`). «Reservar visita» es la única acción primaria (amarilla, una por vista) y lleva el contexto a `/reservar/?categoria=&servicio=`; la urgencia (WhatsApp + llamar) vive solo en `Urgencia.astro` y el pie. No añadir botones sueltos con textos nuevos.

Sin local físico: atienden en todo el país (`zona: 'Todo el país'`). Confirmar si hay zonas con recargo por traslado o tiempos de espera distintos.

## Por confirmar con el cliente (no vienen de Instagram)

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
- [ ] Confirmar los pasos de «Cómo funciona» y las preguntas frecuentes de `/reservar/`.
- [ ] Dominio, y publicar (Cloudflare Pages).
- [ ] Texto de privacidad: revisarlo con un abogado y actualizarlo si se agregan analíticas.

## Reservas (Cal.com)

La web ya no tiene servidor: no hay panel admin, seguimiento por código ni reseñas. Las reservas son un calendario de **Cal.com** incrustado en `/reservar/`.

**Propuesta de configuración (PROPUESTA mía, no datos del negocio: confirmar con el dueño antes de usarla).** Supone un técnico con una cuenta; con dos técnicos se duplica la capacidad por día.

| Ajuste en Cal.com | Valor propuesto | Por qué |
|---|---|---|
| Días disponibles | Lunes a sábado (domingo cerrado) | Urgencias van aparte, por WhatsApp. |
| Horario (en *Availability*) | Tres ventanas por día: 8:00–10:00, 11:00–13:00 y 14:00–16:00 | Cada ventana mide 2 h, así que ofrece un solo turno (8:00, 11:00 y 2:00 p. m.). Ajustar al horario real. |
| Duración: Climatización | 120 min | Mantenimiento o instalación de un aire. |
| Duración: Electricidad / Agua y gas | 90 min | Diagnóstico y reparación habitual. |
| Duración: Seguridad y acceso | 120 min | Instalación de un control de acceso. |
| Tiempo de traslado (buffer después de cada visita) | 45 min | Moverse entre sectores. |
| Intervalo entre horarios | Por defecto (la duración del evento) | El máximo permitido es 120 min; los turnos se definen con las ventanas de arriba. Queda 1 h libre entre uno y otro para traslado y almuerzo. |
| Máximo de visitas por día | 3 (en cada tipo de evento) | Es lo que cabe en la jornada; con un buffer de 45 min entre cada una. |
| Antelación mínima | 24 horas | Igual que la regla del sitio anterior: desde mañana. |
| Hasta cuándo se puede reservar | 30 días | Evita agendas lejanas. |
| Confirmación | Automática (o manual, si prefiere aprobar cada una) | Ver «Dónde se ven las reservas». |
| Preguntas obligatorias | Servicio exacto, sector, referencia, teléfono (WhatsApp) y detalle | Para llegar sabiendo qué se va a resolver. |
| Días bloqueados | Feriados de República Dominicana | Agregarlos en su calendario. |

Datos que hacen falta del dueño: horario real, cuántos técnicos hay, si trabaja los sábados y cuánto dura de verdad cada tipo de visita.

Para activarlo (una sola vez):
1. Crear la cuenta en cal.com y conectar Google Calendar.
2. Crear **un tipo de evento por categoría** con estos *slugs* (o cambiarlos en `CAL_EVENTOS` de `src/datos/negocio.ts`): `visita-climatizacion`, `visita-electricidad`, `visita-agua-y-gas`, `visita-seguridad-y-acceso`, más `visita-tecnica` como general.
3. En cada evento: duración de la visita, horario de atención, **tiempo de traslado entre visitas** (buffer), antelación mínima (desde mañana), días bloqueados, y preguntas obligatorias: servicio exacto, sector, referencia y teléfono. Activar correo de confirmación y recordatorio.
4. Poner el usuario en `CAL_USUARIO` (`src/datos/negocio.ts`). Mientras esté vacío, `/reservar/` muestra «el calendario se abre muy pronto» y la reserva por WhatsApp.

Ya se pueden **borrar en Vercel** las variables `KV_REST_API_URL`, `KV_REST_API_TOKEN`, `ADMIN_TOKEN`, `SITE_URL`, `TELEGRAM_BOT_TOKEN` y `TELEGRAM_CHAT_ID`, y la base de Upstash Redis (borrará las solicitudes y reseñas guardadas).

### Por confirmar con el dueño
- **Garantía:** el texto dice «garantía de satisfacción, condiciones al confirmar». Si de verdad devuelven el dinero, decirlo y definir las condiciones.
- **Chequeo RD$ 1,000:** viene de flyers de 2024–2025; confirmar que sigue vigente.
- **Horario, zonas con recargo, duración de cada visita** y si atiende llamadas en el 809-877-3377.

## Precios por servicio (listo para crecer)

`/precios` se arma sola desde `CATEGORIAS_PRECIOS` en `src/datos/precios.ts`. Hoy el cliente **solo publica tarifas de aires acondicionados** (Instagram, 2022-2026), así que las otras tres categorías (electricidad, agua y gas, seguridad) muestran «se cotiza según tu caso» y los factores que definen el precio, sin cifras inventadas.

Para publicar tarifas de otro servicio: en su categoría pasar `publicado: true`, llenar `fecha`, `alcance` y `bloques` (tipos `lista`, `tarjetas` o `tabla`) y, si quiere, `destacado` (como el chequeo). No hay que tocar la página. `/precios/#electricidad` abre directamente esa categoría.
