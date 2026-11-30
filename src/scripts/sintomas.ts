// Selector de síntomas de La escuelita. Cada grupo [data-sintomas] arranca con el primer síntoma seleccionado (el HTML ya viene así,
// por si el script tarda) y al elegir otro se cruzan los paneles: el activo entra con fundido y ascenso, y sus causas aparecen una a una.
document.querySelectorAll<HTMLElement>('[data-sintomas]').forEach((grupo) => {
  const botones = [...grupo.querySelectorAll<HTMLButtonElement>('[data-sintoma]')];
  const paneles = [...grupo.querySelectorAll<HTMLElement>('[data-resultado]')];
  if (!botones.length) return;

  const elegir = (id: string) => {
    botones.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.sintoma === id)));
    paneles.forEach((p) => {
      const activo = p.dataset.resultado === id;
      p.dataset.activo = String(activo);
      p.toggleAttribute('inert', !activo);
    });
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
});
