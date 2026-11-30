// Tarifas publicadas por el propio negocio en su Instagram (reels del 4 y 6 de octubre de 2026).
// Son de MANO DE OBRA y solo para aires tipo split. POR CONFIRMAR con el dueño que sigan vigentes antes de publicar.
export const PRECIOS_FECHA = 'octubre de 2026';

export const INSTALACION = {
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

export const MANTENIMIENTO = {
  columnas: ['12,000 y 18,000 BTU', '24,000 BTU', '36,000 BTU'],
  filas: [
    { t: 'Básico', p: [2000, 2500, 3000] },
    { t: 'Profundo', p: [2500, 3000, 3500] },
    { t: 'Profundo quitando la turbina y la tarjeta', p: [3500, 4500, 5000] },
    { t: 'Desmontar, desarmar y limpiar pieza por pieza', p: [5000, 6000, 7000] },
    { t: 'Mantenimiento de compresor', p: [1000, 1500, 2000] },
  ],
};

export const DESINSTALACION = {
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
