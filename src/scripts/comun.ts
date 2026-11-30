// Comportamientos comunes a todas las páginas. Cada bloque comprueba que el elemento exista, para servir en cualquier página.

// Menú móvil: se cierra al elegir un enlace.
const menu = document.getElementById('menu-movil') as HTMLDetailsElement | null;
menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => (menu.open = false)));

// La barra inferior del móvil se esconde sobre el formulario, para no tapar el botón de enviar.
const barra = document.getElementById('barra-movil');
const formulario = document.getElementById('reserva');
if (barra && formulario) {
  new IntersectionObserver((es) => es.forEach((x) => barra.classList.toggle('translate-y-full', x.isIntersecting)), { threshold: 0.25 }).observe(formulario);
}

// Encabezado: sombra al bajar.
const enc = document.getElementById('encabezado');
if (enc) {
  const sombra = () => enc.classList.toggle('shadow-md', scrollY > 8);
  sombra();
  addEventListener('scroll', sombra, { passive: true });
}

// Enlace activo del menú según la sección visible (solo en la portada, donde existen esas secciones).
const enlaces = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav]')];
const secciones = enlaces.map((a) => (a.hash ? document.querySelector(a.hash) : null)).filter(Boolean) as Element[];
if (secciones.length) {
  const activo = new IntersectionObserver((es) => es.forEach((x) => {
    if (!x.isIntersecting) return;
    enlaces.forEach((a) => {
      const on = a.hash === '#' + x.target.id;
      a.classList.toggle('text-azul', on);
      a.classList.toggle('underline', on);
    });
  }), { rootMargin: '-45% 0px -50% 0px' });
  secciones.forEach((s) => activo.observe(s));
}

// Aparición al hacer scroll, escalonada entre hermanos.
const io = new IntersectionObserver((es) => es.forEach((x) => {
  if (!x.isIntersecting) return;
  const el = x.target as HTMLElement;
  const hermanos = [...(el.parentElement?.querySelectorAll(':scope > .revelar') ?? [])];
  el.style.transitionDelay = Math.min(hermanos.indexOf(el), 5) * 70 + 'ms';
  el.classList.add('visto');
  io.unobserve(el);
}), { threshold: 0.12 });
document.querySelectorAll('.revelar').forEach((el) => io.observe(el));

// Pestañas: botones [data-tab="pref-id"] que muestran el panel [data-panel="pref-id"].
export const grupo = (pref: string, def: string) => {
  const tabs = [...document.querySelectorAll<HTMLButtonElement>(`[data-tab^="${pref}-"]`)];
  const paneles = [...document.querySelectorAll<HTMLElement>(`[data-panel^="${pref}-"]`)];
  const mostrar = (id: string) => {
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.tab === id)));
    paneles.forEach((p) => p.classList.toggle('hidden', p.dataset.panel !== id));
  };
  tabs.forEach((t) => t.addEventListener('click', () => mostrar(t.dataset.tab!)));
  mostrar(`${pref}-${def}`);
};
