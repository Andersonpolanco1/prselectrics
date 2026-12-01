// Servicios tomados de la bio de @prselectrics (aires acondicionados, electricidad, electrónica, inversores, plomería,
// calentadores de agua, controles de acceso) y de lo que muestran sus reels. Los ítems marcados en README como «por confirmar»
// deben revisarse con el dueño antes de publicar.
import { EQUIPOS } from './equipos';

export type Servicio = { titulo: string; items: string[]; urgencia?: boolean; guia?: { texto: string; enlace: string } };
export type Categoria = { id: string; titulo: string; texto: string; icono: string[]; servicios: Servicio[] };

export const CATEGORIAS: Categoria[] = [
  {
    id: 'climatizacion',
    titulo: 'Climatización',
    texto: 'Aires acondicionados que enfrían bien y gastan lo justo.',
    icono: ['M12 2v20', 'M4.9 7l14.2 10', 'M4.9 17 19.1 7'],
    servicios: [
      { titulo: 'Instalación de aires', items: ['Mini split e inverter', 'Pre-instalaciones', 'Desinstalación y mudanza de aires'] },
      { titulo: 'Mantenimiento y limpieza', items: ['Mantenimiento básico y profundo', 'Limpieza completa desarmando el equipo', 'Mantenimiento de compresor y desagüe'] },
      { titulo: 'Reparación y diagnóstico', items: ['Chequeo del equipo', 'Equipos que no enfrían o se congelan', 'Compresores y tarjetas electrónicas', 'Fugas de gas refrigerante'], guia: { texto: '¿Qué le pasa a tu aire?', enlace: '/escuelita/#diagnostico' } },
      { titulo: 'Carga de gas y vacío', items: ['Vacío con herramienta profesional', 'Recarga de gas refrigerante'] },
    ],
  },
  {
    id: 'electricidad',
    titulo: 'Electricidad y energía',
    texto: 'Instalaciones seguras y respaldo para que no te quedes sin luz.',
    icono: ['M13 2 3 14h9l-1 8 10-12h-9l1-8z'],
    servicios: [
      { titulo: 'Electricidad', items: ['Cortos, apagones y fallas', 'Paneles y breakers', 'Tomacorrientes e iluminación', 'Cableado nuevo y reformas'], guia: { texto: 'Señales de que necesitas ayuda', enlace: '/escuelita/#electricidad' } },
      { titulo: 'Inversores y respaldo', items: ['Instalación de inversores', 'Respaldo con baterías'], guia: { texto: 'Cómo elegir y cuándo pedir ayuda', enlace: '/escuelita/#inversores' } },
      { titulo: 'Electrónica', items: ['Reparación de equipos electrónicos'] },
    ],
  },
  {
    id: 'agua-gas',
    titulo: 'Agua y gas',
    texto: 'Plomería, calentadores y revisión de gas para tu hogar o negocio.',
    icono: ['M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z'],
    servicios: [
      { titulo: 'Plomería', items: ['Fugas y filtraciones', 'Bombas presurizadoras', 'Filtrado de agua'], guia: { texto: 'Señales y qué hacer en una fuga', enlace: '/escuelita/#agua-gas' } },
      { titulo: 'Calentadores de agua', items: ['Instalación', 'Reparación y mantenimiento'], guia: { texto: 'Cómo debe quedar instalado', enlace: '/escuelita/#calentadores' } },
      { titulo: 'Fuga de gas', items: ['Si hueles a gas, escríbenos ya', 'Revisión de la instalación'], urgencia: true },
    ],
  },
  {
    id: 'seguridad',
    titulo: 'Seguridad y acceso',
    texto: 'Controla quién entra a tu vivienda, edificio o local.',
    icono: ['M7 11V7a5 5 0 0 1 10 0v4', 'M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z'],
    servicios: [{ titulo: 'Controles de acceso', items: ['Instalación y configuración', 'Para viviendas, edificios y locales comerciales'] }],
  },
];

export const SERVICIOS = CATEGORIAS.flatMap((c) => c.servicios);
export const OPCIONES_RESERVA = [...SERVICIOS.map((s) => s.titulo), 'Compra de un equipo', 'No estoy seguro / otro'];

// ---- Formulario de cotización ----
// El cliente elige una categoría y luego marca UNO o VARIOS servicios exactos (cada uno es una opción propia y se puede combinar).
// Los nombres siguen sus tarifas publicadas (instalación, pre instalación, desinstalación, mantenimientos, compresor, chequeo) y
// lo que muestra su Instagram; los de seguridad y acceso están POR CONFIRMAR (no hay trabajos publicados).
export type GrupoForm = { titulo?: string; opciones: string[] };
export type CategoriaForm = { id: string; titulo: string; grupos: GrupoForm[] };
export const CATEGORIAS_FORM: CategoriaForm[] = [
  {
    id: 'climatizacion',
    titulo: 'Climatización',
    grupos: [
      { titulo: 'Instalación y traslado', opciones: ['Instalación de aire', 'Pre-instalación (tubería, cableado y desagüe)', 'Desinstalación de aire', 'Desinstalar y volver a instalar (mudanza de aire)'] },
      { titulo: 'Mantenimiento', opciones: ['Mantenimiento básico', 'Mantenimiento profundo', 'Limpieza completa (desarmar pieza por pieza)', 'Mantenimiento de compresor', 'Mantenimiento del desagüe o bomba de drenaje'] },
      { titulo: 'Diagnóstico y reparación', opciones: ['Chequeo o diagnóstico', 'Reparación de aire', 'Reparación de compresor', 'Reparación de tarjeta electrónica'] },
      { titulo: 'Gas y sistema', opciones: ['Carga de gas', 'Vacío del sistema', 'Detección y reparación de fuga de gas refrigerante'] },
    ],
  },
  {
    id: 'electricidad',
    titulo: 'Electricidad y energía',
    grupos: [
      { titulo: 'Electricidad', opciones: ['Falla eléctrica o corto circuito', 'Revisión del tablero y breakers', 'Instalación o cambio de breaker', 'Instalación de tomacorrientes e interruptores', 'Instalación de iluminación', 'Cableado nuevo o remodelación eléctrica', 'Línea eléctrica dedicada (aire, calentador)', 'Instalación de electrodomésticos o soportes'] },
      { titulo: 'Inversores y respaldo', opciones: ['Compra e instalación de inversor', 'Reparación de inversor', 'Instalación o cambio de baterías', 'Revisión del sistema de respaldo'] },
      { titulo: 'Electrónica', opciones: ['Reparación de equipos electrónicos'] },
    ],
  },
  {
    id: 'agua-gas',
    titulo: 'Agua y gas',
    grupos: [
      { titulo: 'Plomería', opciones: ['Reparación de fuga de agua o filtración', 'Instalación o cambio de tuberías', 'Instalación de bomba presurizadora', 'Instalación de filtro de agua u ósmosis'] },
      { titulo: 'Calentadores de agua', opciones: ['Instalación de calentador eléctrico', 'Instalación de calentador a gas', 'Reparación o mantenimiento de calentador'] },
      { titulo: 'Gas', opciones: ['Revisión por olor o fuga de gas'] },
    ],
  },
  {
    id: 'seguridad',
    titulo: 'Seguridad y acceso',
    grupos: [{ opciones: ['Instalación de control de acceso', 'Reparación o ajuste de control de acceso'] }],
  },
  { id: 'equipos', titulo: 'Compra de equipos', grupos: [{ opciones: [...EQUIPOS.map((e) => e.nombre), 'Otro equipo'] }] },
  { id: 'otro', titulo: 'No estoy seguro', grupos: [{ opciones: ['Necesito que me orienten'] }] },
];

// Los botones «Reservar este servicio», de la escuelita y de las herramientas llevan un título de tarjeta; aquí se traduce a las
// opciones exactas del formulario que se marcan por defecto.
export const MAPA_SERVICIOS: Record<string, string[]> = {
  'Instalación de aires': ['Instalación de aire'],
  'Mantenimiento y limpieza': ['Mantenimiento básico'],
  'Reparación y diagnóstico': ['Chequeo o diagnóstico'],
  'Carga de gas y vacío': ['Carga de gas', 'Vacío del sistema'],
  'Electricidad': ['Falla eléctrica o corto circuito'],
  'Inversores y respaldo': ['Compra e instalación de inversor'],
  'Electrónica': ['Reparación de equipos electrónicos'],
  'Plomería': ['Reparación de fuga de agua o filtración'],
  'Calentadores de agua': ['Instalación de calentador eléctrico'],
  'Fuga de gas': ['Revisión por olor o fuga de gas'],
  'Controles de acceso': ['Instalación de control de acceso'],
  'Compra de un equipo': [],
  'No estoy seguro / otro': ['Necesito que me orienten'],
};

// Resumen de cada categoría en la portada (las opciones exactas están en el formulario de cotización) y su guía de La escuelita.
export const DESTACADOS: Record<string, string[]> = {
  climatizacion: ['Instalación, traslado y desinstalación de aires acondicionados', 'Mantenimiento básico, profundo y de compresor', 'Diagnóstico y reparación', 'Carga de gas, vacío y detección de fugas'],
  electricidad: ['Fallas, tableros y breakers', 'Cableado, iluminación y tomacorrientes', 'Inversores y sistemas de respaldo', 'Reparación de equipos electrónicos'],
  'agua-gas': ['Plomería, filtraciones y bombas presurizadoras', 'Calentadores de agua eléctricos y a gas', 'Filtros de agua y ósmosis', 'Revisión por olor o fuga de gas'],
  seguridad: ['Instalación de controles de acceso', 'Configuración y ajuste'],
};
export const CORTO: Record<string, string> = { climatizacion: 'climatización', electricidad: 'electricidad', 'agua-gas': 'agua y gas', seguridad: 'seguridad' };
// Cada categoría con falla común enlaza a su guía de La escuelita con el MISMO gancho, para que se lea como una sola función.
const GANCHO_ESCUELITA = '¿Algo falla? Míralo en la escuelita';
export const GUIAS: Record<string, { texto: string; enlace: string }> = {
  climatizacion: { texto: GANCHO_ESCUELITA, enlace: '/escuelita/#aires' },
  electricidad: { texto: GANCHO_ESCUELITA, enlace: '/escuelita/#electricidad' },
  'agua-gas': { texto: GANCHO_ESCUELITA, enlace: '/escuelita/#agua-gas' },
};

// «Ten esto a mano»: lo que el cliente debería tener listo según la categoría que elige en el formulario (y el ejemplo del campo «cuéntanos el problema»).
// Solo se afirman reglas de cobro que el negocio ya publicó (piso, distancia a la corriente y desagüe, de aires); lo demás es orientación práctica.
export type Previa = { titulo: string; resumen: string; ejemplo: string; items: [string, string][] };
export const PREVIA: Record<string, Previa> = {
  climatizacion: {
    titulo: 'Para tu aire acondicionado',
    resumen: 'Marca y modelo · BTU · Piso · Foto del equipo',
    ejemplo: 'Ej.: Mi mini split de 12,000 BTU en la sala no enfría y gotea. Es en un segundo piso.',
    items: [
      ['Marca y modelo del equipo', 'Están en la etiqueta de la unidad interior.'],
      ['Capacidad en BTU', 'Si no la sabes, la calculadora de la sección Herramientas te da una idea.'],
      ['En qué piso está', 'Primero, segundo, tercero o último: el precio cambia según el piso.'],
      ['Dónde está la corriente', 'Si queda a más de un metro del aire, la electricidad se cobra aparte.'],
      ['Si hay un desagüe cercano', 'Si hay que hacer un desagüe nuevo, también se cobra aparte.'],
      ['Una foto del equipo y del lugar', 'Envíala por WhatsApp: cotizamos más rápido y sin sorpresas.'],
    ],
  },
  electricidad: {
    titulo: 'Para tu instalación eléctrica',
    resumen: 'Qué pasa · Foto del tablero · Equipos conectados',
    ejemplo: 'Ej.: En la cocina salta el breaker cada vez que uso el microondas y la nevera a la vez.',
    items: [
      ['Qué pasa y desde cuándo', 'Si salta el breaker, se va la luz en una zona o algo huele a quemado.'],
      ['Una foto del tablero', 'Con la tapa abierta, para ver los breakers y su estado.'],
      ['Qué equipos usas en esa línea', 'Aire, nevera, bomba o inversor: así vemos si aguanta la carga.'],
      ['Marca y modelo del inversor o las baterías', 'Si tu caso es de respaldo de energía: están en la etiqueta del equipo.'],
      ['Si hay chispas u olor a quemado', 'Apaga el breaker general y escríbenos como urgencia, sin esperar la cita.'],
    ],
  },
  'agua-gas': {
    titulo: 'Para agua y gas',
    resumen: 'Qué pasa y dónde · Tipo de calentador · Foto o video',
    ejemplo: 'Ej.: El calentador eléctrico no calienta y gotea por debajo.',
    items: [
      ['Qué pasa y dónde', 'Fuga, poca presión, agua fría… y en qué parte de la casa.'],
      ['Tipo de calentador', 'Eléctrico, de paso, de tanque o a gas; con marca y modelo si los ves.'],
      ['Una foto o un video corto', 'De la fuga, la tubería o el equipo: cotizamos más rápido.'],
      ['Si hay una fuga de agua', 'Cierra la llave de paso mientras llegamos.'],
      ['Si hueles a gas', 'No enciendas nada, ventila, cierra la llave del gas y escríbenos como urgencia desde afuera.'],
    ],
  },
  seguridad: {
    titulo: 'Para tu control de acceso',
    resumen: 'Qué controlar · Cuántos usuarios · Tipo de portón · Foto',
    ejemplo: 'Ej.: Portón corredizo de un edificio con 12 apartamentos; queremos abrir con tarjeta.',
    items: [
      ['Qué quieres controlar', 'Una puerta, un portón, un garaje o la entrada de un edificio.'],
      ['Cuántas personas lo usan', 'Para saber cuántas tarjetas, huellas o códigos hacen falta.'],
      ['Tipo de puerta o portón', 'Material, tamaño y si abre con motor o con cerradura eléctrica.'],
      ['Marca y modelo del control actual', 'Si ya tienes uno y quieres repararlo o cambiarlo.'],
      ['Una foto de la entrada', 'Y de dónde llega la corriente más cercana.'],
    ],
  },
  equipos: {
    titulo: 'Para comprar un equipo',
    resumen: 'Qué equipo · Espacio · Instalación · Foto del lugar',
    ejemplo: 'Ej.: Quiero un aire inverter de 12,000 BTU para un cuarto de 15 m², con instalación.',
    items: [
      ['Qué equipo buscas', 'Aire, calentador, inversor o accesorio, y la capacidad que necesitas.'],
      ['Para qué espacio es', 'Los metros cuadrados ayudan a elegir; la calculadora de Herramientas te orienta.'],
      ['Si quieres que lo instalemos', 'Indícalo y te cotizamos el equipo y la instalación juntos.'],
      ['Dónde va a quedar', 'Piso y distancia a la corriente: influyen en la instalación.'],
      ['Una foto del lugar', 'Para ver si hay que preparar algo antes.'],
    ],
  },
  otro: {
    titulo: 'Para orientarte mejor',
    resumen: 'Qué ocurre · Desde cuándo · Foto o video',
    ejemplo: 'Cuéntanos con tus palabras qué está pasando; nosotros te decimos qué servicio necesitas.',
    items: [
      ['Qué ocurre, con tus palabras', 'No hace falta saber el término técnico.'],
      ['Desde cuándo pasa', 'Y si empeora o va y viene.'],
      ['Qué equipo o instalación es', 'Aire, calentador, luz, agua, portón… lo que sea.'],
      ['Una foto o un video corto', 'Una imagen explica más que mil palabras.'],
    ],
  },
};
