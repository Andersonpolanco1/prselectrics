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
    texto: 'Plomería y agua caliente sin sorpresas.',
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
  climatizacion: ['Instalación, traslado y desinstalación de aires', 'Mantenimiento básico, profundo y de compresor', 'Diagnóstico y reparación', 'Carga de gas, vacío y detección de fugas'],
  electricidad: ['Fallas, tableros y breakers', 'Cableado, iluminación y tomacorrientes', 'Inversores y sistemas de respaldo', 'Reparación de equipos electrónicos'],
  'agua-gas': ['Plomería, filtraciones y bombas presurizadoras', 'Calentadores de agua eléctricos y a gas', 'Filtros de agua y ósmosis', 'Revisión por olor o fuga de gas'],
  seguridad: ['Instalación de controles de acceso', 'Configuración y ajuste'],
};
export const CORTO: Record<string, string> = { climatizacion: 'climatización', electricidad: 'electricidad', 'agua-gas': 'agua y gas', seguridad: 'seguridad' };
export const GUIAS: Record<string, { texto: string; enlace: string }> = {
  climatizacion: { texto: 'Qué le pasa a tu aire', enlace: '/escuelita/#aires' },
  electricidad: { texto: 'Señales de que necesitas ayuda', enlace: '/escuelita/#electricidad' },
  'agua-gas': { texto: 'Señales y qué hacer', enlace: '/escuelita/#agua-gas' },
};
