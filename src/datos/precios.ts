// Precios por categoría de servicio. La página /precios se arma sola a partir de CATEGORIAS_PRECIOS:
//  - Una categoría con `publicado: true` muestra sus bloques (tablas de tarifas).
//  - Una con `publicado: false` muestra «se cotiza según el caso» y los factores que influyen en el precio (sin cifras inventadas).
// Para publicar tarifas de otro servicio: pasar `publicado` a true, llenar `fecha`, `alcance` y `bloques` (tipos abajo). No hay que tocar la página.
// Hoy el negocio solo publica tarifas de AIRES ACONDICIONADOS tipo split (su Instagram: reels de octubre de 2026 y flyers del chequeo).
export const PRECIOS_FECHA = 'octubre de 2026';

export type Fila = { t: string; p: number | null; nota?: string };
export type Bloque =
  | { tipo: 'lista'; id: string; tab: string; titulo: string; filas: Fila[]; extras?: Fila[]; notas?: string[] } // precio por fila, con extras y notas al lado
  | { tipo: 'tarjetas'; id: string; tab: string; columnas: string[]; filas: { t: string; p: number[] }[] }         // una tarjeta por columna (p. ej. capacidad)
  | { tipo: 'tabla'; id: string; tab: string; columnas: string[]; filas: { t: string; p: number[] }[] };           // tabla con filas y columnas
export type CategoriaPrecios = {
  id: string;            // coincide con CATEGORIAS_FORM (servicios.ts)
  nombre: string;
  linea: string;         // una línea bajo el nombre en el selector
  servicio: string;      // título de MAPA_SERVICIOS que preselecciona el formulario de cotización
  publicado: boolean;
  fecha?: string;        // cuándo se publicaron las tarifas (solo si publicado)
  alcance: string;       // a qué aplican las tarifas
  destacado?: { titulo: string; nota: string };
  bloques: Bloque[];
  influye: string[];     // factores que definen el precio cuando no hay tarifa publicada
};

const INSTALACION = {
  titulo: 'Instalación de aires de 12,000 BTU',
  filas: [
    { t: 'Básica', p: 4000 },
    { t: 'Pre instalación', p: 5000 },
    { t: 'Segundo piso con palometa', p: 5000 },
    { t: 'Tercer piso con palometa', p: 7000 },
    { t: 'Último piso con palometa', p: 4500 },
    { t: 'Instalación completa', p: null as number | null, nota: 'A evaluar' },
  ],
  extras: [
    { t: 'Palometa (soporte)', p: 800 },
    { t: 'Kit de caja de breaker', p: 1500, nota: 'Alambre, breaker doble y caja; solo para instalar la caja de breaker' },
  ],
  notas: [
    'Precio solo de mano de obra.',
    'No incluye electricidad ni plomería.',
    'Si la corriente está a más de un metro de distancia, la electricidad se cobra aparte.',
    'Si hay que hacer un desagüe, también se cobra aparte.',
  ],
};

const MANTENIMIENTO = {
  columnas: ['12,000 y 18,000 BTU', '24,000 BTU', '36,000 BTU'],
  filas: [
    { t: 'Básico', p: [2000, 2500, 3000] },
    { t: 'Profundo', p: [2500, 3000, 3500] },
    { t: 'Profundo quitando la turbina y la tarjeta', p: [3500, 4500, 5000] },
    { t: 'Desmontar, desarmar y limpiar pieza por pieza', p: [5000, 6000, 7000] },
    { t: 'Mantenimiento de compresor', p: [1000, 1500, 2000] },
  ],
};

const DESINSTALACION = {
  columnas: ['12,000 BTU', '18,000 BTU', '24,000 BTU', '36,000 BTU'],
  filas: [
    { t: 'Aire con compresor en el techo', p: [1500, 2000, 2500, 3000] },
    { t: 'Primer piso con palometa', p: [2000, 2500, 3000, 3500] },
    { t: 'Segundo piso con palometa', p: [2500, 3000, 3500, 4000] },
    { t: 'Tercer piso con palometa', p: [3000, 3500, 4000, 4500] },
    { t: 'Último piso con palometa', p: [2000, 2500, 3000, 3500] },
    { t: 'Compresor pre instalación', p: [2000, 2500, 3000, 3500] },
  ],
};

export const rd = (n: number) => `RD$ ${n.toLocaleString('en-US')}`;

// Chequeo (diagnóstico) de aires: flyers de noviembre de 2024 y enero de 2025 («solo RD$1,000 por chequeo; si vas a reparar
// el equipo el chequeo no se paga»). Es MÁS VIEJO que las tarifas de octubre de 2026: POR CONFIRMAR que sigue vigente.
export const CHEQUEO = { precio: 1000, nota: 'Si repara el equipo con nosotros, el chequeo no se cobra.', fecha: 'enero de 2025' };

export const CATEGORIAS_PRECIOS: CategoriaPrecios[] = [
  {
    id: 'climatizacion',
    nombre: 'Climatización',
    linea: 'Aires acondicionados',
    servicio: 'Instalación de aires',
    publicado: true,
    fecha: PRECIOS_FECHA,
    alcance: 'mano de obra, solo para aires tipo split',
    destacado: { titulo: `Chequeo de tu aire: ${rd(CHEQUEO.precio)}`, nota: CHEQUEO.nota },
    bloques: [
      { tipo: 'lista', id: 'instalacion', tab: 'Instalación', ...INSTALACION },
      { tipo: 'tarjetas', id: 'mantenimiento', tab: 'Mantenimiento', ...MANTENIMIENTO },
      { tipo: 'tabla', id: 'desinstalacion', tab: 'Desinstalación', ...DESINSTALACION },
    ],
    influye: [],
  },
  {
    id: 'electricidad',
    nombre: 'Electricidad y energía',
    linea: 'Instalaciones, fallas e inversores',
    servicio: 'Electricidad',
    publicado: false,
    alcance: '',
    bloques: [],
    influye: [
      'Si es una falla (diagnóstico y reparación) o una instalación nueva.',
      'La cantidad de puntos, metros de cable y breakers que lleve.',
      'Los materiales y el equipo (por ejemplo, el inversor y sus baterías).',
      'El estado de la instalación actual y el acceso al tablero.',
    ],
  },
  {
    id: 'agua-gas',
    nombre: 'Agua y gas',
    linea: 'Plomería y calentadores',
    servicio: 'Plomería',
    publicado: false,
    alcance: '',
    bloques: [],
    influye: [
      'El tipo de trabajo: reparar una fuga, instalar o cambiar un equipo.',
      'El equipo y los materiales (calentador, tubería, bomba, filtro).',
      'El acceso a la tubería o al lugar de instalación.',
      'Si la instalación es nueva o hay que adaptar una existente.',
    ],
  },
  {
    id: 'seguridad',
    nombre: 'Seguridad y acceso',
    linea: 'Controles de acceso',
    servicio: 'Controles de acceso',
    publicado: false,
    alcance: '',
    bloques: [],
    influye: [
      'El tipo de puerta o portón y cuántos accesos se controlan.',
      'Cuántas personas lo usan (tarjetas, huellas o códigos).',
      'El equipo elegido y la instalación eléctrica que necesite.',
      'Si es una instalación nueva o la reparación de un sistema existente.',
    ],
  },
];
