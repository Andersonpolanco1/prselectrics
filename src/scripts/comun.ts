// Comportamientos comunes a todas las páginas. Cada bloque comprueba que el elemento exista, para servir en cualquier página.

// Menú móvil: se cierra al elegir un enlace.
const menu = document.getElementById('menu-movil') as HTMLDetailsElement | null;
menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => (menu.open = false)));

// Encabezado: pasa a blanco al bajar (las páginas con cabecera clara lo llevan siempre blanco: data-fijo), se compacta y gana sombra.
const enc = document.getElementById('encabezado');
if (enc) {
  const actualizar = () => {
    enc.dataset.compacto = String(scrollY > 24);
    if (!enc.dataset.fijo && enc.dataset.menu !== 'true') enc.dataset.scrolled = String(scrollY > 24);
  };
  actualizar();
  addEventListener('scroll', actualizar, { passive: true });
  // Menú móvil a pantalla completa: bloquea el scroll del fondo y deja el encabezado en blanco mientras está abierto.
  menu?.addEventListener('toggle', () => {
    document.body.style.overflow = menu.open ? 'hidden' : '';
    enc.dataset.menu = String(menu.open);
    // El menú abierto ya trae su botón de reservar: la barra inferior se esconde para no repetirlo.
    document.documentElement.toggleAttribute('data-menu-abierto', menu.open);
    if (menu.open) enc.dataset.scrolled = 'true'; else actualizar();
  });
}

// Indicador amarillo bajo el enlace activo del menú: se desliza al enlace con el cursor o el foco y vuelve al activo.
const navP = document.querySelector<HTMLElement>('nav[aria-label="Principal"]');
const indicador = document.getElementById('nav-barra');
if (navP && indicador) {
  const enlacesNav = [...navP.querySelectorAll<HTMLAnchorElement>('a')];
  const poner = (a?: HTMLElement) => {
    if (!a || !navP.offsetWidth) { indicador.style.opacity = '0'; return; }
    const n = navP.getBoundingClientRect(), r = a.getBoundingClientRect();
    indicador.style.opacity = '1';
    indicador.style.width = r.width + 'px';
    indicador.style.transform = `translateX(${r.left - n.left}px)`;
  };
  const volver = () => poner(enlacesNav.find((a) => a.dataset.activo === 'true'));
  enlacesNav.forEach((a) => { a.addEventListener('mouseenter', () => poner(a)); a.addEventListener('focus', () => poner(a)); a.addEventListener('blur', volver); });
  navP.addEventListener('mouseleave', volver);
  new MutationObserver(volver).observe(navP, { attributes: true, subtree: true, attributeFilter: ['data-activo'] });
  addEventListener('resize', volver);
  document.fonts?.ready.then(volver);
  volver();
}

// Botones «Reservar visita» fijos (barra inferior del móvil y botón del encabezado): se esconden mientras haya a la vista el botón principal
// de reservar de la propia página (así nunca se repite) y aparecen en cuanto el visitante lo deja atrás.
const barraMovil = document.getElementById('barra-movil');
const encReservar = document.getElementById('enc-reservar');
if (barraMovil || encReservar) {
  const principales = [...document.querySelectorAll<HTMLElement>('main a.btn-primaria[href^="/reservar"]')];
  const visibles = new Set<Element>();
  const actualizar = () => {
    const ocultar = visibles.size > 0;
    if (barraMovil) barraMovil.dataset.oculta = String(ocultar);
    if (encReservar) { encReservar.dataset.oculto = String(ocultar); encReservar.toggleAttribute('inert', ocultar); }
  };
  const io = new IntersectionObserver((es) => {
    es.forEach((x) => (x.isIntersecting ? visibles.add(x.target) : visibles.delete(x.target)));
    actualizar();
  });
  principales.forEach((el) => io.observe(el));
  actualizar();
}

// Enlace activo del menú según la sección visible (solo en la portada, donde existen esas secciones).
const enlaces = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav]')];
const secciones = enlaces.map((a) => (a.hash ? document.querySelector(a.hash) : null)).filter(Boolean) as Element[];
if (secciones.length) {
  // Cada sección activa solo su propio enlace: al entrar a la franja central se marca y al salir (hacia arriba o hacia abajo) se desmarca.
  const activo = new IntersectionObserver((es) => es.forEach((x) => {
    enlaces.forEach((a) => {
      if (a.hash === '#' + x.target.id) a.dataset.activo = String(x.isIntersecting);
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
