// Contenido de «La escuelita de PRS» (/escuelita). Los criterios, consejos y enlaces salen de las propias publicaciones del dueño en
// Instagram (mayo a octubre de 2026); las explicaciones breves son conocimiento técnico general. Las causas de cada síntoma son
// posibles causas comunes, no un diagnóstico: solo la revisión en el sitio lo confirma.
export const SINTOMAS = [
  { id: 'no-enfria', t: 'No enfría bien', causas: ['Filtros o serpentín sucios', 'Falta de gas refrigerante (posible fuga)', 'Unidad exterior sucia o con falla'], servicio: 'Reparación y diagnóstico' },
  { id: 'congela', t: 'Se congela', causas: ['Poca circulación de aire por suciedad', 'Baja carga de gas refrigerante', 'Sensor o tarjeta con falla'], servicio: 'Reparación y diagnóstico' },
  { id: 'gotea', t: 'Gotea agua', causas: ['Desagüe tapado o sin buena pendiente', 'Bandeja de condensados sucia', 'Unidad mal nivelada'], servicio: 'Mantenimiento y limpieza' },
  { id: 'ruido', t: 'Hace ruido', causas: ['Turbina o ventilador sucios o flojos', 'Soportes o piezas sueltas', 'Desgaste del compresor'], servicio: 'Reparación y diagnóstico' },
  { id: 'olor', t: 'Mal olor', causas: ['Humedad y suciedad en el evaporador', 'Bandeja o desagüe con residuos'], servicio: 'Mantenimiento y limpieza' },
  { id: 'error', t: 'Muestra un error', causas: ['Código de falla de la tarjeta', 'Sensor dañado', 'Problema eléctrico'], servicio: 'Reparación y diagnóstico' },
  { id: 'no-enciende', t: 'No enciende', causas: ['Breaker disparado o sin corriente', 'Tarjeta o capacitor dañados', 'Falla del control o de la pantalla'], servicio: 'Reparación y diagnóstico' },
];

// Los seis criterios de una buena instalación son los que publicó el dueño (reel del 28 de mayo de 2026).
export const CRITERIOS = [
  { t: 'Espacio entre la pared y la unidad interior', d: 'El aire necesita espacio para entrar y circular bien; también facilita el mantenimiento.' },
  { t: 'Equipo bien fijo y nivelado', d: 'Evita vibraciones y que el agua condensada se acumule en vez de salir por el desagüe.' },
  { t: 'Hueco de la pared bien tapado', d: 'Impide filtraciones de agua y aire, y que entren insectos.' },
  { t: 'Sifón en la tubería', d: 'Evita que el agua escurra por la tubería hacia el hueco de la pared.' },
  { t: 'Vacío al sistema', d: 'Saca el aire y la humedad antes de cargar el gas; protege el compresor y la eficiencia del equipo.' },
  { t: 'Buen desagüe', d: 'El agua de condensación debe salir sin gotear sobre el piso ni la pared.' },
];

export const CONSEJOS = [
  'Haz la limpieza completa del sistema al menos cada dos años: evita daños serios en el equipo y en tu salud.',
  'Deja siempre espacio alrededor de la unidad interior para que el aire circule bien y el mantenimiento sea de calidad.',
  'Un buen servicio y uno barato no son lo mismo: pregunta qué incluye antes de decidir.',
  'Pide que te expliquen qué se va a hacer y cuánto cuesta antes de empezar.',
];

export const REELS = [
  { t: 'Cómo se hace bien una instalación', enlace: 'https://www.instagram.com/reel/DY3S142x0JN/' },
  { t: 'Cargar un equipo de la manera correcta', enlace: 'https://www.instagram.com/reel/DcCxGO2x0bI/' },
  { t: 'Qué es el superheat', enlace: 'https://www.instagram.com/reel/DcZkhB6xi-O/' },
];

// ---- Otras categorías ----
// ORIGEN del contenido: «dueño» = lo dijo él en su Instagram; «general» = consejo técnico y de seguridad de uso común, escrito para
// completar la sección y POR REVISAR con el dueño antes de publicar. Las causas de cada síntoma son posibles causas comunes, no un
// diagnóstico: solo la revisión en el sitio lo confirma. No sustituye la revisión de un técnico.
export type Sintoma = {
  id: string;
  t: string;
  causas: string[];
  servicio: string; // título de tarjeta/servicio que entiende el formulario de cotización
  urgente?: string; // si existe, se muestra como urgencia con este aviso (y botón de llamar)
};
export type TemaEscuelita = {
  id: string;
  tab: string;
  titulo: string;
  intro: string;
  servicio: string;
  tituloSintomas: string;
  introSintomas: string;
  tituloBien: string;
  introBien: string;
  tituloFinal: string; // título de la tercera sección (consejos o «mientras llega el técnico»)
  prefijo?: string; // inicio del detalle que va al formulario (por defecto «Problema: »)
  chequeo?: boolean; // muestra el precio del chequeo (solo aires)
  reels?: { t: string; enlace: string }[];
  sintomas: Sintoma[]; // el primero queda seleccionado por defecto
  bien: { t: string; d: string; origen: 'dueño' | 'general' }[];
  mientras: string[];
  gas?: boolean; // muestra el aviso de llamar ya
};

export const TEMAS: TemaEscuelita[] = [
  {
    id: 'calentadores',
    tab: 'Calentadores',
    titulo: 'Calentadores de agua',
    intro: 'Cómo reconocer un calentador bien instalado y qué hacer si falla.',
    servicio: 'Calentadores de agua',
    tituloSintomas: '¿Qué le pasa a tu calentador?',
    introSintomas: 'Elige el síntoma y mira las causas más comunes.',
    tituloBien: 'Cómo se ve un calentador bien instalado.',
    introBien: 'Seis puntos que puedes comprobar tú mismo en tu instalación.',
    tituloFinal: 'Mientras llega el técnico.',
    sintomas: [
      { id: 'sin-caliente', t: 'No sale agua caliente', servicio: 'Calentadores de agua', causas: ['Resistencia o termostato dañados (eléctrico)', 'Breaker disparado o sin corriente', 'Encendido o piloto con falla (a gas)', 'Filtro o llave de paso obstruidos'] },
      { id: 'tibia', t: 'El agua sale tibia', servicio: 'Calentadores de agua', causas: ['Capacidad insuficiente para el consumo', 'Termostato mal ajustado o dañado', 'Sedimentos acumulados en el tanque', 'Una válvula en mal estado que mezcla agua fría'] },
      { id: 'gotea', t: 'Gotea o hay humedad', servicio: 'Calentadores de agua', causas: ['Conexiones o mangueras flojas o gastadas', 'Válvula de alivio descargando por exceso de presión', 'Tanque con corrosión (puede requerir cambio)'] },
      { id: 'breaker', t: 'Salta el breaker', servicio: 'Electricidad', causas: ['Resistencia en cortocircuito o con fuga a tierra', 'Cable o breaker de capacidad insuficiente', 'Humedad en las conexiones eléctricas'] },
      { id: 'ruidos', t: 'Ruidos o tarda en calentar', servicio: 'Calentadores de agua', causas: ['Sedimentos o sarro acumulados', 'Resistencia con incrustaciones', 'Presión o caudal de agua bajos'] },
      { id: 'llama', t: 'A gas: llama inestable', servicio: 'Calentadores de agua', urgente: 'Si además hueles a gas, es una urgencia: no enciendas llamas ni interruptores, ventila y cierra la llave del gas.', causas: ['Poca presión de gas o regulador con falla', 'Quemadores sucios u obstruidos', 'Mala ventilación o tiro del calentador'] },
    ],
    bien: [
      { t: 'Filtro en la entrada de agua', d: 'Protege el equipo de sedimentos y alarga su vida.', origen: 'dueño' },
      { t: 'Válvulas bien puestas', d: 'Para aislar el equipo y aliviar la presión de forma segura.', origen: 'dueño' },
      { t: 'Tubería adecuada', d: 'Del material y diámetro que pide el equipo.', origen: 'dueño' },
      { t: 'Mangueras correctas', d: 'Flexibles aptas para agua caliente, no cualquiera.', origen: 'dueño' },
      { t: 'Piezas inoxidables', d: 'No se oxidan ni dejan filtraciones con el tiempo.', origen: 'dueño' },
      { t: 'Breaker y cable propios', d: 'Del tamaño que exige el equipo, con su protección independiente.', origen: 'general' },
    ],
    mientras: ['Si gotea: cierra la llave de paso del agua y apaga el breaker del calentador.', 'No abras ni manipules el equipo mientras está encendido.', 'Si es a gas y hueles gas: no enciendas llamas ni interruptores, ventila, cierra la llave del gas y llama desde afuera.'],
  },
  {
    id: 'electricidad',
    tab: 'Electricidad',
    titulo: 'Electricidad',
    intro: 'Señales de que tu instalación eléctrica necesita revisión y cómo se ve un trabajo bien hecho.',
    servicio: 'Electricidad',
    tituloSintomas: '¿Qué señales ves en tu instalación?',
    introSintomas: 'Elige la señal y mira las causas más comunes.',
    tituloBien: 'Cómo se ve un trabajo eléctrico bien hecho.',
    introBien: 'Puntos que puedes comprobar en tu tablero y tu cableado.',
    tituloFinal: 'Mientras llega el técnico.',
    sintomas: [
      { id: 'breaker', t: 'El breaker se dispara', servicio: 'Electricidad', causas: ['Sobrecarga: demasiados equipos en la misma línea', 'Cortocircuito en un cable o en un equipo', 'Breaker desgastado o de menor capacidad que la carga', 'Humedad en cajas o tomacorrientes'] },
      { id: 'caliente', t: 'Tomacorrientes calientes u olor a quemado', servicio: 'Electricidad', urgente: 'Desconecta lo que esté conectado, no uses esa línea y llama a un técnico. Si ves humo, corta la energía general si puedes hacerlo con seguridad y sal del lugar.', causas: ['Conexión floja o cable de calibre insuficiente', 'Sobrecarga sostenida en la línea', 'Tomacorriente desgastado o de mala calidad'] },
      { id: 'parpadean', t: 'Las luces parpadean', servicio: 'Electricidad', causas: ['Conexión floja en el circuito', 'Bombillo o balasto dañado', 'Variaciones de voltaje o neutro flojo'] },
      { id: 'chispas', t: 'Chispazos o ruido al conectar', servicio: 'Electricidad', urgente: 'Deja de usar ese tomacorriente y desconecta el equipo. No lo manipules: llama a un técnico.', causas: ['Tomacorriente o enchufe dañados', 'Contactos flojos o sulfatados', 'Equipo con falla interna'] },
      { id: 'sin-corriente', t: 'Una línea sin corriente', servicio: 'Electricidad', causas: ['Breaker apagado o dañado', 'Conexión suelta en el tablero o en una caja', 'Cable cortado o dañado'] },
      { id: 'toques', t: 'Sientes toques al tocar un equipo', servicio: 'Electricidad', urgente: 'Deja de usar ese equipo, desconéctalo y no lo toques con las manos mojadas. Llama a un técnico.', causas: ['Falta de conexión a tierra', 'Fuga de corriente en el equipo', 'Humedad en la instalación'] },
    ],
    bien: [
      { t: 'Breakers del amperaje correcto', d: 'Cada línea con la protección que le corresponde.', origen: 'general' },
      { t: 'Cables del calibre adecuado', d: 'Según la carga que van a llevar.', origen: 'general' },
      { t: 'Conexión a tierra', d: 'Protege a las personas y a tus equipos.', origen: 'general' },
      { t: 'Canalización ordenada y protegida', d: 'Sin cables sueltos ni empalmes a la vista.', origen: 'general' },
      { t: 'Tablero limpio e identificado', d: 'Cada circuito rotulado, para actuar rápido en una emergencia.', origen: 'general' },
    ],
    mientras: ['No sigas reseteando un breaker que se dispara: algo lo está causando.', 'Desconecta los equipos de esa línea y no los vuelvas a conectar.', 'No abras el tablero ni toques cables: llama a un técnico.', 'Si ves humo o chispas, corta la energía general si puedes hacerlo con seguridad y sal del lugar.'],
  },
  {
    id: 'inversores',
    tab: 'Inversores',
    titulo: 'Inversores y respaldo',
    intro: 'Venta, reparación e instalación de inversores: cómo elegir y cuándo pedir ayuda.',
    servicio: 'Inversores y respaldo',
    tituloSintomas: '¿Qué le pasa a tu inversor?',
    introSintomas: 'Elige el síntoma y mira las causas más comunes.',
    tituloBien: 'Cómo se ve un respaldo bien instalado.',
    introBien: 'Lo que debe tener un inversor bien elegido e instalado.',
    tituloFinal: 'Mientras llega el técnico.',
    sintomas: [
      { id: 'no-respalda', t: 'Se va la luz y no respalda', servicio: 'Inversores y respaldo', causas: ['Baterías descargadas o agotadas', 'Inversor apagado, con falla o fusible dañado', 'Breaker de entrada o de salida disparado'] },
      { id: 'duran-poco', t: 'Las baterías duran poco', servicio: 'Inversores y respaldo', causas: ['Baterías envejecidas', 'Consumo mayor al que el inversor puede respaldar', 'Carga incompleta o cargador con falla'] },
      { id: 'se-apaga', t: 'Se apaga al conectar equipos', servicio: 'Inversores y respaldo', causas: ['Sobrecarga: la suma de vatios supera la capacidad', 'Equipos de arranque fuerte (aires, bombas, neveras)', 'Baterías sin capacidad de entrega suficiente'] },
      { id: 'pita', t: 'Pita, se calienta o hace ruido', servicio: 'Inversores y respaldo', causas: ['Poca ventilación o polvo acumulado', 'Alarma por sobrecarga o batería baja', 'Ventilador o componentes desgastados'] },
      { id: 'no-carga', t: 'No carga las baterías', servicio: 'Inversores y respaldo', causas: ['Cargador interno dañado', 'Bornes o conexiones sulfatadas o flojas', 'Baterías sulfatadas o defectuosas'] },
    ],
    bien: [
      { t: 'Capacidad según lo que quieres respaldar', d: 'Suma los vatios de los equipos que quieres mantener encendidos.', origen: 'general' },
      { t: 'Baterías adecuadas al inversor', d: 'Del tipo y capacidad que el equipo necesita.', origen: 'general' },
      { t: 'Lugar seco y ventilado', d: 'El calor y la humedad acortan la vida del inversor y las baterías.', origen: 'general' },
      { t: 'Cableado y protecciones correctos', d: 'Cables del calibre adecuado y breakers a la entrada y salida.', origen: 'general' },
    ],
    mientras: ['Apaga y desconecta los equipos sensibles hasta que lo revisen.', 'No abras el inversor ni las baterías: hay riesgo eléctrico.', 'Anota qué equipos quieres respaldar y cuántas horas: así cotizamos mejor.'],
  },
  {
    id: 'agua-gas',
    tab: 'Agua y gas',
    titulo: 'Plomería y gas',
    intro: 'Señales de problemas de agua y qué hacer si hueles a gas.',
    servicio: 'Plomería',
    tituloSintomas: '¿Qué problema tienes con el agua o el gas?',
    introSintomas: 'Elige el problema y mira las causas más comunes.',
    tituloBien: 'Cómo se ve un trabajo de plomería bien hecho.',
    introBien: 'Lo que debe cumplir una instalación de agua bien hecha.',
    tituloFinal: 'Mientras llega el técnico.',
    gas: true,
    sintomas: [
      { id: 'presion', t: 'Baja presión de agua', servicio: 'Plomería', causas: ['Filtro u obstrucción en la tubería', 'Bomba presurizadora con falla', 'Fuga o llave de paso parcialmente cerrada'] },
      { id: 'humedad', t: 'Manchas de humedad', servicio: 'Plomería', causas: ['Filtración en una tubería empotrada', 'Conexión o sifón con fuga', 'Humedad por lluvia o por condensación'] },
      { id: 'gotea', t: 'Una llave o tubería gotea', servicio: 'Plomería', causas: ['Empaque o cartucho gastado', 'Conexión floja', 'Tubería dañada o corroída'] },
      { id: 'bomba', t: 'La bomba no para o hace ruido', servicio: 'Plomería', causas: ['Presostato desajustado', 'Fuga en la instalación', 'Aire en la tubería o bomba desgastada'] },
      { id: 'gas', t: 'Olor a gas', servicio: 'Fuga de gas', urgente: 'Es una urgencia: no enciendas llamas ni interruptores, ventila, cierra la llave del gas, sal y llama desde afuera.', causas: ['Fuga en una conexión, manguera o regulador', 'Llama apagada con salida de gas'] },
    ],
    bien: [
      { t: 'Tuberías y conexiones del material adecuado', d: 'Pensadas para la presión y el uso que van a tener.', origen: 'general' },
      { t: 'Llaves de paso accesibles', d: 'Para cortar el agua rápido ante una fuga.', origen: 'general' },
      { t: 'Sin fugas al probar con presión', d: 'Se comprueba antes de cerrar paredes o entregar el trabajo.', origen: 'general' },
      { t: 'Piezas de buena calidad', d: 'Inoxidables o del material correcto: duran más y no gotean.', origen: 'dueño' },
    ],
    mientras: ['Si hay una fuga de agua, cierra la llave de paso y seca lo que pueda mojarse.', 'Si hueles a gas: no enciendas llamas ni interruptores, ventila, cierra la llave del gas, sal y llama desde afuera.', 'No intentes reparar tuberías de gas por tu cuenta.'],
  },
];

// Aires: mismos bloques que el resto, armados con los datos ya existentes (síntomas, los seis criterios del dueño y sus consejos).
export const TEMA_AIRES: TemaEscuelita = {
  id: 'aires',
  tab: 'Aires acondicionados',
  titulo: 'Aires acondicionados',
  intro: 'Qué le pasa a tu aire y cómo se instala bien.',
  servicio: 'Instalación de aires',
  tituloSintomas: '¿Qué le pasa a tu aire?',
  introSintomas: 'Elige el síntoma y mira las causas más comunes.',
  tituloBien: 'Así se hace bien una instalación.',
  introBien: 'Seis puntos que puedes comprobar tú mismo. Si tu técnico los cumple, el trabajo está bien hecho.',
  tituloFinal: 'Consejos del técnico.',
  prefijo: 'Mi aire: ',
  chequeo: true,
  reels: REELS,
  sintomas: SINTOMAS,
  bien: CRITERIOS.map((c) => ({ ...c, origen: 'dueño' as const })),
  mientras: CONSEJOS,
};

export const TODOS: TemaEscuelita[] = [TEMA_AIRES, ...TEMAS];
