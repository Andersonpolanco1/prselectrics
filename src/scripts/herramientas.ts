// Calculadoras de la página /herramientas: BTU (600 BTU por m² más ajustes) y consumo mensual. Estimados orientativos.
// Calculadora de BTU: 600 BTU por m² + 600 por persona extra (desde la 3.ª) + 400 por equipo que da calor + cocina, todo × factor de sol.
const num = (id: string) => parseFloat((document.getElementById(id) as HTMLInputElement).value);
const TAMANOS = [9000, 12000, 18000, 24000, 36000, 48000, 60000];
const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
const calcBtu = () => {
  const area = num('btu-area'), personas = num('btu-personas') || 1, equipos = num('btu-equipos') || 0;
  const vacio = document.getElementById('btu-vacio')!, res = document.getElementById('btu-res')!;
  if (!(area >= 4)) { vacio.textContent = Number.isNaN(area) ? 'Escribe el área de tu espacio y verás aquí el aire recomendado.' : 'Escribe un área de al menos 4 m².'; vacio.classList.remove('hidden'); res.classList.add('hidden'); return; }
  const cocina = parseFloat((document.getElementById('btu-espacio') as HTMLSelectElement).value);
  const sol = parseFloat((document.getElementById('btu-sol') as HTMLSelectElement).value);
  const estimado = (area * 600 + Math.max(0, personas - 2) * 600 + equipos * 400 + cocina) * sol;
  const rec = TAMANOS.find((t) => t * 1.05 >= estimado) ?? 60000;
  vacio.classList.add('hidden'); res.classList.remove('hidden');
  document.getElementById('btu-rec')!.textContent = fmt(rec);
  document.getElementById('btu-ton')!.textContent = `≈ ${(rec / 12000).toLocaleString('es-DO', { maximumFractionDigits: 1 })} tonelada${rec === 12000 ? '' : 's'} de refrigeración`;
  document.getElementById('btu-est')!.textContent = `Tu espacio necesita unos ${fmt(estimado)} BTU; te conviene el tamaño de aire que más se acerca a eso.`;
  const aviso = document.getElementById('btu-aviso')!;
  const grande = estimado > 36000;
  aviso.classList.toggle('hidden', !grande);
  if (grande) aviso.textContent = 'Para un espacio tan grande suele convenir más de un equipo o un sistema distinto. Cotiza con nosotros para evaluarlo.';
  const cta = document.getElementById('btu-cta') as HTMLElement;
  const detalle = `Quiero cotizar un aire de ${fmt(rec)} BTU (espacio de ${area} m², ${personas} persona${personas === 1 ? '' : 's'}).`;
  cta.setAttribute('href', '/?servicio=' + encodeURIComponent('Instalación de aires') + '&detalle=' + encodeURIComponent(detalle) + '#reservar');
};
['btu-area', 'btu-personas', 'btu-equipos', 'btu-espacio', 'btu-sol'].forEach((id) => document.getElementById(id)?.addEventListener('input', calcBtu));
calcBtu();
// En el celular el resultado queda debajo del formulario: al terminar de escribir el área, lo mostramos.
document.getElementById('btu-area')?.addEventListener('change', () => {
  const r = document.getElementById('r-btu')!.getBoundingClientRect();
  if (innerWidth < 1024 && !document.getElementById('btu-res')!.classList.contains('hidden') && r.top > innerHeight * 0.7) r.top > 0 && document.getElementById('r-btu')!.scrollIntoView({ behavior: 'smooth', block: 'center' });
});
// Pasa del resultado de BTU a la calculadora de consumo con ese tamaño ya elegido.
document.getElementById('btu-gasto')?.addEventListener('click', () => {
  const sel = document.getElementById('c-btu') as HTMLSelectElement, rec = parseInt((document.getElementById('btu-rec')!.textContent ?? '').replace(/,/g, ''), 10);
  const op = [...sel.options].map((o) => +o.value);
  sel.value = String(op.includes(rec) ? rec : op[op.length - 1]);
  sel.dispatchEvent(new Event('input'));
  const tab = document.querySelector('[data-tab=h-consumo]') as HTMLElement;
  tab.click(); tab.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// ¿Cuánto gasta?: vatios = BTU / EER (convencional ≈ 10, inverter ≈ 14); kWh = vatios × horas × días / 1000.
const calcConsumo = () => {
  const btu = num('c-btu'), horas = num('c-horas'), dias = num('c-dias'), tarifa = num('c-tarifa');
  if (!(horas > 0 && dias > 0)) return;
  const kwh = (eer: number) => (btu / eer) * horas * dias / 1000;
  const conv = kwh(10), inv = kwh(14);
  document.getElementById('c-conv-kwh')!.textContent = fmt(conv);
  document.getElementById('c-inv-kwh')!.textContent = fmt(inv);
  const dif = document.getElementById('c-dif')!;
  if (tarifa > 0) {
    document.getElementById('c-conv-rd')!.textContent = `≈ RD$ ${fmt(conv * tarifa)} al mes`;
    document.getElementById('c-inv-rd')!.textContent = `≈ RD$ ${fmt(inv * tarifa)} al mes`;
    dif.classList.remove('hidden');
    dif.textContent = `Con tu uso, un inverter podría ahorrarte unos RD$ ${fmt((conv - inv) * tarifa)} al mes frente a uno convencional.`;
  } else {
    document.getElementById('c-conv-rd')!.textContent = 'Escribe el precio del kWh para ver el costo';
    document.getElementById('c-inv-rd')!.textContent = '';
    dif.classList.add('hidden');
  }
};
['c-btu', 'c-horas', 'c-dias', 'c-tarifa'].forEach((id) => document.getElementById(id)?.addEventListener('input', calcConsumo));
calcConsumo();

