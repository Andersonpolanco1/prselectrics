// Equipos que se ven a la venta o instalados en su Instagram (reels de mayo a agosto de 2026 y flyer de inversores).
// POR CONFIRMAR con el dueño: qué equipos vende hoy, marcas, disponibilidad y precios (no se publican precios).
export type Equipo = { id: string; cat: string; nombre: string; texto: string; foto: string; alt: string };

export const EQUIPOS: Equipo[] = [
  { id: 'aire-inverter', cat: 'Aires', nombre: 'Aires acondicionados inverter', texto: 'Mini split inverter nuevo con kit de instalación. Pregunta por capacidades y marcas disponibles.', foto: '/img/equipos/aire-inverter.webp', alt: 'Aire acondicionado mini split inverter nuevo con su unidad exterior y kit de tubería' },
  { id: 'calentador-paso', cat: 'Calentadores', nombre: 'Calentador eléctrico de paso', texto: 'Agua caliente al instante, con pantalla digital de temperatura.', foto: '/img/equipos/calentador-paso.webp', alt: 'Calentador eléctrico de paso EcoHeat con pantalla digital' },
  { id: 'calentador-gas', cat: 'Calentadores', nombre: 'Calentador a gas Lorenzetti LZ 750 BP', texto: 'Calentador a gas de paso, el más buscado de su línea.', foto: '/img/equipos/calentador-gas.webp', alt: 'Calentador de gas Lorenzetti LZ 750 BP instalado' },
  { id: 'calentador-tanque', cat: 'Calentadores', nombre: 'Calentador eléctrico de tanque', texto: 'Tanque con filtro, válvulas y tubería, instalados completos.', foto: '/img/equipos/calentador-tanque.webp', alt: 'Calentador eléctrico de tanque instalado con filtro y válvulas' },
  { id: 'calentador-compacto', cat: 'Calentadores', nombre: 'Calentador compacto de tanque', texto: 'Para lavamanos y cocinas; con válvula de alivio integrada.', foto: '/img/equipos/calentador-compacto.webp', alt: 'Calentador eléctrico compacto Bosch con válvula de alivio' },
  { id: 'inversor', cat: 'Energía', nombre: 'Inversores', texto: 'Venta, reparación e instalación de todo tipo de inversores, para que un apagón no te pare.', foto: '/img/equipos/inversor.webp', alt: 'Inversor cargador cuasi senoidal' },
  { id: 'bomba-drenaje', cat: 'Accesorios', nombre: 'Bomba de drenaje para aire acondicionado', texto: 'Evacúa el agua del aire cuando el desagüe no baja por gravedad.', foto: '/img/equipos/bomba-drenaje.webp', alt: 'Caja de bomba de drenaje para aire acondicionado con logo PRS Electrics' },
];
