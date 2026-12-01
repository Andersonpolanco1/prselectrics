// Calculadoras de la página /herramientas: BTU (600 BTU por m² más ajustes) y consumo mensual. Estimados orientativos.
// Calculadora de BTU: 600 BTU por m² + 600 por persona extra (desde la 3.ª) + 400 por equipo que da calor + cocina, todo × factor de sol.
const num = (id: string) => parseFloat((document.getElementById(id) as HTMLInputElement).value);
const entre = (n: number, min: number, max: number) => Math.min(Math.max(n, min), max);
const TAMANOS = [9000, 12000, 18000, 24000, 36000, 48000, 60000];
const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
const calcBtu = () => {
  const area = num('btu-area'), personas = entre(num('btu-personas') || 1, 1, 30), equipos = entre(num('btu-equipos') || 0, 0, 20);
  const vacio = document.getElementById('btu-vacio')!, res = document.getElementById('btu-res')!;
  if (!(area >= 4)) { vacio.textContent = Number.isNaN(area) ? 'Escribe el área de tu espacio y verás aquí el aire recomendado.' : 'Escribe un área de al menos 4 m².'; vacio.classList.remove('hidden'); res.classList.add('hidden'); return; }
  const cocina = parseFloat((document.getElementById('btu-espacio') as HTMLSelectElement).value);
  const sol = parseFloat((document.getElementById('btu-sol') as HTMLSelectElement).value);
  const estimado = (area * 600 + Math.max(0, personas - 2) * 600 + equipos * 400 + cocina) * sol;
  const rec = TAMANOS.find((t) => t * 1.05 >= estimado) ?? 60000;
  vacio.classList.add('hidden'); res.classList.remove('hidden');
  document.getElementById('btu-rec')!.textContent = fmt(rec);
  document.getElementById('btu-ton')!.textContent = `≈ ${(rec / 12000).toLocaleString('es-DO', { maximumFractionDigits: 1 })} tonelada${rec === 12000 ? '' : 's'} de refrigeración`;
  document.getElementById('btu-est')!.textContent = `Tu espacio necesita unos ${fmt(estimado)} BTU. Recomendamos el tamaño de aire igual o superior más cercano.`;
  const aviso = document.getElementById('btu-aviso')!;
  const grande = estimado > 36000;
  aviso.classList.toggle('hidden', !grande);
  if (grande) aviso.textContent = 'Para un espacio tan grande suele convenir más de un equipo o un sistema distinto. Cotiza con nosotros para evaluarlo.';
  const cta = document.getElementById('btu-cta') as HTMLElement;
  const detalle = `Quiero cotizar un aire de ${fmt(rec)} BTU (espacio de ${area} m², ${personas} persona${personas === 1 ? '' : 's'}).`;
  cta.setAttribute('href', '/reservar/?categoria=climatizacion&servicio=' + encodeURIComponent('Instalación de aires') + '&detalle=' + encodeURIComponent(detalle));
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

// ¿Cuánto gasta?: el SEER es BTU por vatio-hora a lo largo de la temporada, así que kWh = BTU × horas × días / (SEER × 1000).
// SEER típico asumido: convencional 13, inverter 18. Si el cliente conoce el de su equipo (viene en la etiqueta), lo escribe y se usa ese.
const SEER_CONV = 13, SEER_INV = 18;
const calcConsumo = () => {
  const btu = num('c-btu'), horas = entre(num('c-horas'), 0, 24), dias = entre(num('c-dias'), 0, 31), tarifa = num('c-tarifa');
  if (!(horas > 0 && dias > 0)) return;
  const tipo = (document.getElementById('c-tipo') as HTMLSelectElement).value as '' | 'inv' | 'conv';
  const seerPropio = num('c-seer');
  const propio = seerPropio >= 8 && seerPropio <= 40 ? seerPropio : 0;
  // El SEER propio solo aplica al tipo elegido; sin tipo elegido no se sabe a cuál pertenece.
  const seerConv = tipo === 'conv' && propio ? propio : SEER_CONV;
  const seerInv = tipo === 'inv' && propio ? propio : SEER_INV;
  const kwh = (seer: number) => (btu * horas * dias) / (seer * 1000);
  const conv = kwh(seerConv), inv = kwh(seerInv);
  const set = (id: string, v: string) => (document.getElementById(id)!.textContent = v);
  set('c-conv-seer', String(seerConv)); set('c-inv-seer', String(seerInv));
  set('c-conv-kwh', fmt(conv)); set('c-inv-kwh', fmt(inv));
  for (const [id, mio] of [['conv', tipo === 'conv'], ['inv', tipo === 'inv']] as const) {
    document.getElementById(`c-${id}-tu`)!.classList.toggle('hidden', !mio);
    document.getElementById(`c-${id}-card`)!.classList.toggle('ring-2', mio);
    document.getElementById(`c-${id}-card`)!.classList.toggle('ring-amarillo', mio);
  }
  const dif = document.getElementById('c-dif')!;
  if (tarifa > 0) {
    set('c-conv-rd', `≈ RD$ ${fmt(conv * tarifa)} al mes`);
    set('c-inv-rd', `≈ RD$ ${fmt(inv * tarifa)} al mes`);
    const ahorro = (conv - inv) * tarifa;
    const texto = tipo === 'conv'
      ? `Un aire inverter típico (SEER ${SEER_INV}) te ahorraría unos RD$ ${fmt(Math.max(0, ahorro))} al mes frente al tuyo.`
      : tipo === 'inv'
        ? `Frente a un aire convencional típico (SEER ${SEER_CONV}), tu inverter te ahorra unos RD$ ${fmt(Math.max(0, ahorro))} al mes.`
        : `Con tu uso, un inverter podría ahorrarte unos RD$ ${fmt(Math.max(0, ahorro))} al mes frente a uno convencional.`;
    dif.classList.remove('hidden');
    dif.textContent = texto;
  } else {
    set('c-conv-rd', 'Escribe el precio del kWh para ver el costo');
    set('c-inv-rd', '');
    dif.classList.add('hidden');
  }
};
['c-btu', 'c-tipo', 'c-seer', 'c-horas', 'c-dias', 'c-tarifa'].forEach((id) => document.getElementById(id)?.addEventListener('input', calcConsumo));
calcConsumo();

// Límites de los campos numéricos: el navegador deja escribir cualquier número, así que al salir del campo se ajusta al rango permitido
// (y el SEER avisa mientras está fuera de rango, porque en ese caso se usa el valor típico).
document.querySelectorAll<HTMLInputElement>('[data-panel] input[type=number]').forEach((el) => {
  const min = el.min === '' ? -Infinity : parseFloat(el.min), max = el.max === '' ? Infinity : parseFloat(el.max);
  el.addEventListener('change', () => {
    const v = parseFloat(el.value);
    if (Number.isNaN(v)) return;
    const ajustado = entre(v, min, max);
    if (ajustado !== v) { el.value = String(ajustado); el.dispatchEvent(new Event('input', { bubbles: true })); }
  });
});
const seer = document.getElementById('c-seer') as HTMLInputElement, ayuda = document.getElementById('c-seer-ayuda')!;
const textoAyuda = ayuda.textContent;
seer.addEventListener('input', () => {
  const v = parseFloat(seer.value), fuera = !Number.isNaN(v) && (v < 8 || v > 40);
  ayuda.textContent = fuera ? 'Escribe un SEER entre 8 y 40; mientras tanto usamos el valor típico.' : textoAyuda;
  ayuda.classList.toggle('font-bold', fuera);
  ayuda.classList.toggle('text-red-700', fuera);
});
