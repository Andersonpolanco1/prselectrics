// Servicios tomados de la bio de @prselectrics y de lo que hacen sus reels, más lo habitual en el rubro.
export type Servicio = { id: string; titulo: string; texto: string; items: string[]; icono: string[] };

export const SERVICIOS: Servicio[] = [
  {
    id: 'aires',
    titulo: 'Aires acondicionados',
    texto: 'Que tu equipo enfríe bien y gaste lo justo.',
    items: ['Instalación de mini split e inverter', 'Mantenimiento y limpieza', 'Reparación y diagnóstico', 'Carga de gas y vacío', 'Pre-instalaciones'],
    icono: ['M12 2v20', 'M4.9 7l14.2 10', 'M4.9 17 19.1 7'],
  },
  {
    id: 'electricidad',
    titulo: 'Electricidad',
    texto: 'Instalaciones seguras para casas y negocios.',
    items: ['Cortos, apagones y fallas', 'Paneles y breakers', 'Tomacorrientes e iluminación', 'Cableado nuevo y reformas', 'Revisión de consumo'],
    icono: ['M13 2 3 14h9l-1 8 10-12h-9l1-8z'],
  },
  {
    id: 'inversores',
    titulo: 'Inversores y electrónica',
    texto: 'Que no te quedes sin energía.',
    items: ['Instalación de inversores', 'Respaldo con baterías', 'Reparación de equipos electrónicos', 'Tarjetas de aires y neveras'],
    icono: ['M12 22v-5', 'M9 8V2', 'M15 8V2', 'M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z'],
  },
  {
    id: 'plomeria',
    titulo: 'Plomería',
    texto: 'Del goteo al problema grande.',
    items: ['Fugas y filtraciones', 'Bombas presurizadoras', 'Filtrado de agua', 'Instalación de baños y cocinas'],
    icono: ['M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z'],
  },
  {
    id: 'calentadores',
    titulo: 'Calentadores de agua',
    texto: 'Agua caliente sin sorpresas.',
    items: ['Instalación de calentadores', 'Reparación y mantenimiento', 'Revisión de gas', 'Calentadores eléctricos y de gas'],
    icono: ['M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z'],
  },
  {
    id: 'acceso',
    titulo: 'Controles de acceso',
    texto: 'Entra quien debe entrar.',
    items: ['Portones y barreras', 'Cerraduras y lectores', 'Intercomunicadores', 'Control para edificios y negocios'],
    icono: ['M7 11V7a5 5 0 0 1 10 0v4', 'M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z'],
  },
];

export const OPCIONES_RESERVA = [...SERVICIOS.map((s) => s.titulo), 'Urgencia (fuga de gas, corto, sin luz)', 'No estoy seguro'];
