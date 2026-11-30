// Selector de síntomas de La escuelita. Cada grupo [data-sintomas] arranca con el primer síntoma seleccionado (el HTML ya viene así,
// por si el script tarda) y al elegir otro se cruzan los paneles: el activo entra con fundido y ascenso, y sus causas aparecen una a una.
document.querySelectorAll<HTMLElement>('[data-sintomas]').forEach((grupo) => {
  const botones = [...grupo.querySelectorAll<HTMLButtonElement>('[data-sintoma]')];
  const paneles = [...grupo.querySelectorAll<HTMLElement>('[data-resultado]')];
  if (!botones.length) return;

  const caja = grupo.querySelector<HTMLElement>('.paneles');
  // La caja toma la altura del panel activo (con transición CSS): sin huecos vacíos cuando el síntoma tiene pocas causas.
  const ajustar = () => {
    const activo = paneles.find((p) => p.dataset.activo === 'true');
    if (caja && activo && activo.offsetHeight > 0) caja.style.height = activo.offsetHeight + 'px';
  };
  const elegir = (id: string) => {
    botones.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.sintoma === id)));
    paneles.forEach((p) => {
      const activo = p.dataset.resultado === id;
      p.dataset.activo = String(activo);
      p.toggleAttribute('inert', !activo);
    });
    ajustar();
  };

  botones.forEach((b) =>
    b.addEventListener('click', () => {
      if (b.getAttribute('aria-pressed') === 'true') return;
      b.classList.remove('pop');
      void b.offsetWidth; // reinicia la animación
      b.classList.add('pop');
      elegir(b.dataset.sintoma!);
    }),
  );

  // Flechas izquierda y derecha cambian de síntoma sin soltar el foco.
  botones.forEach((b, i) =>
    b.addEventListener('keydown', (e) => {
      const paso = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!paso) return;
      e.preventDefault();
      const sig = botones[(i + paso + botones.length) % botones.length];
      sig.focus();
      sig.click();
    }),
  );

  elegir(botones.find((b) => b.getAttribute('aria-pressed') === 'true')?.dataset.sintoma ?? botones[0].dataset.sintoma!);
  // Si el grupo cambia de tamaño (se muestra su pestaña, gira el teléfono, se parte distinto el texto), se vuelve a medir.
  new ResizeObserver(ajustar).observe(grupo);
});
