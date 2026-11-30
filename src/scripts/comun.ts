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

// Globo de gancho del botón de WhatsApp: aparece unos segundos después de entrar, una sola vez por visita, se puede cerrar,
// se esconde solo a los 14 s y cuando el formulario está a la vista (para no estorbar).
const gancho = document.getElementById('gancho');
if (gancho) {
  const ping = document.getElementById('gancho-ping');
  const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cerrado = false;
  let temporizador: number | undefined;
  const marca = () => { try { sessionStorage.setItem('gancho-visto', '1'); } catch { /* sin almacenamiento */ } };
  const visto = (() => { try { return sessionStorage.getItem('gancho-visto') === '1'; } catch { return false; } })();
  const ocultar = () => { gancho.dataset.abierto = 'false'; clearTimeout(temporizador); };
  const mostrar = () => {
    if (cerrado || visto || document.querySelector('dialog[open]')) return;
    if (formulario && formulario.getBoundingClientRect().top < innerHeight && formulario.getBoundingClientRect().bottom > 0) return;
    gancho.dataset.abierto = 'true';
    marca();
    if (ping && !reducir) ping.classList.add('ping-on');
    temporizador = window.setTimeout(ocultar, 14000);
  };
  document.getElementById('gancho-cerrar')?.addEventListener('click', () => { cerrado = true; ocultar(); marca(); });
  gancho.querySelector('a')?.addEventListener('click', () => { cerrado = true; marca(); });
  if (formulario) new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) ocultar(); }), { threshold: 0.1 }).observe(formulario);
  setTimeout(mostrar, 6000);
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
  return mostrar;
};
