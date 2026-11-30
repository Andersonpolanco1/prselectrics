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
