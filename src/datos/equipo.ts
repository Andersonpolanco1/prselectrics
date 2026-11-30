// Quién atiende. Mientras sea null, la sección «Quién te atiende» NO aparece en la portada (nunca se muestra un marcador vacío).
// Para activarla: poner nombre, rol, una foto real (public/img/equipo/...) y un texto corto escrito con el dueño. Ejemplo:
//   export const DUENO = { nombre: 'Nombre Apellido', rol: 'Fundador y técnico principal', foto: '/img/equipo/dueno.webp',
//     alt: 'Nombre Apellido, fundador de PRS Electrics, trabajando en una instalación', texto: 'Dos o tres frases en primera persona…' };
export type Persona = { nombre: string; rol: string; foto: string; alt: string; texto: string };
export const DUENO: Persona | null = null;
