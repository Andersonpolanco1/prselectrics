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
      { titulo: 'Instalación de aires', items: ['Mini split e inverter', 'Pre-instalaciones'] },
      { titulo: 'Mantenimiento y limpieza', items: ['Limpieza de unidad interior y exterior', 'Revisión general del equipo'] },
      { titulo: 'Reparación y diagnóstico', items: ['Equipos que no enfrían', 'Fallas eléctricas y electrónicas del aire'], guia: { texto: '¿Qué le pasa a tu aire?', enlace: '/escuelita/#diagnostico' } },
      { titulo: 'Carga de gas y vacío', items: ['Vacío con herramienta profesional', 'Recarga de gas refrigerante'] },
    ],
  },
  {
    id: 'electricidad',
    titulo: 'Electricidad y energía',
    texto: 'Instalaciones seguras y respaldo para que no te quedes sin luz.',
    icono: ['M13 2 3 14h9l-1 8 10-12h-9l1-8z'],
    servicios: [
      { titulo: 'Electricidad', items: ['Cortos, apagones y fallas', 'Paneles y breakers', 'Tomacorrientes e iluminación', 'Cableado nuevo y reformas'] },
      { titulo: 'Inversores y respaldo', items: ['Instalación de inversores', 'Respaldo con baterías'] },
      { titulo: 'Electrónica', items: ['Reparación de equipos electrónicos'] },
    ],
  },
  {
    id: 'agua-gas',
    titulo: 'Agua y gas',
    texto: 'Plomería y agua caliente sin sorpresas.',
    icono: ['M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z'],
    servicios: [
      { titulo: 'Plomería', items: ['Fugas y filtraciones', 'Bombas presurizadoras', 'Filtrado de agua'] },
      { titulo: 'Calentadores de agua', items: ['Instalación', 'Reparación y mantenimiento'] },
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

// Categorías del formulario de cotización: las 4 del sitio + compra de equipos + «no estoy seguro». El cliente elige categoría y luego uno o varios servicios.
export type CategoriaForm = { id: string; titulo: string; servicios: string[] };
export const CATEGORIAS_FORM: CategoriaForm[] = [
  ...CATEGORIAS.map((c) => ({ id: c.id, titulo: c.titulo, servicios: c.servicios.map((sv) => sv.titulo) })),
  { id: 'equipos', titulo: 'Compra de equipos', servicios: [...EQUIPOS.map((e) => e.nombre), 'Otro equipo'] },
  { id: 'otro', titulo: 'No estoy seguro', servicios: ['Necesito que me orienten'] },
];
