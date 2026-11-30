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
// completar la sección y POR REVISAR con el dueño antes de publicar. No sustituye la revisión de un técnico.
export type TemaEscuelita = {
  id: string;
  tab: string;
  titulo: string;
  intro: string;
  servicio: string; // título exacto de un servicio del formulario
  senales: string[];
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
    senales: ['No sale agua caliente o sale tibia', 'Gotea o hay humedad alrededor del equipo', 'Salta el breaker al encenderlo', 'Tarda mucho en calentar o hace ruidos', 'Si es a gas: la llama es inestable o hay olor a gas'],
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
    senales: ['El breaker se dispara seguido', 'Tomacorrientes o cables calientes, o con olor a quemado', 'Las luces parpadean o bajan de intensidad', 'Chispazos o ruido al conectar algo', 'Un tomacorriente o una línea que no da corriente'],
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
    senales: ['Se va la luz y el inversor no responde o pita', 'Las baterías duran muy poco', 'El inversor se apaga al conectar ciertos equipos', 'Se calienta demasiado o hace ruido', 'No carga las baterías'],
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
    gas: true,
    senales: ['Baja presión de agua', 'Manchas de humedad en paredes o techos', 'Una tubería o llave que gotea', 'La bomba presurizadora no para o hace ruido', 'Olor a gas (es una urgencia)'],
    bien: [
      { t: 'Tuberías y conexiones del material adecuado', d: 'Pensadas para la presión y el uso que van a tener.', origen: 'general' },
      { t: 'Llaves de paso accesibles', d: 'Para cortar el agua rápido ante una fuga.', origen: 'general' },
      { t: 'Sin fugas al probar con presión', d: 'Se comprueba antes de cerrar paredes o entregar el trabajo.', origen: 'general' },
      { t: 'Piezas de buena calidad', d: 'Inoxidables o del material correcto: duran más y no gotean.', origen: 'dueño' },
    ],
    mientras: ['Si hay una fuga de agua, cierra la llave de paso y seca lo que pueda mojarse.', 'Si hueles a gas: no enciendas llamas ni interruptores, ventila, cierra la llave del gas, sal y llama desde afuera.', 'No intentes reparar tuberías de gas por tu cuenta.'],
  },
];
