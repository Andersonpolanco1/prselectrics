import { costoEnergia, costoFactura, cargoFijo, precioMarginal, desgloseEnergia } from '../datos/tarifa';
// Calculadoras de la página /herramientas: BTU (600 BTU por m² más ajustes) y consumo mensual. Estimados orientativos.
// Calculadora de BTU: 600 BTU por m² + 600 por persona extra (desde la 3.ª) + 400 por equipo que da calor + cocina, todo × factor de sol.
const num = (id: string) => parseFloat((document.getElementById(id) as HTMLInputElement).value);
const entre = (n: number, min: number, max: number) => Math.min(Math.max(n, min), max);
// ---- Rangos coherentes: cada control hijo toma su rango del padre (no acepta cualquier dato) ----
// BTU: el área manda. Máximo 1 persona por cada 2 m² y 1 equipo que da calor por cada 3 m² (con un mínimo de 1 para espacios pequeños).
const AREA: [number, number] = [4, 300];
const limBtu = () => {
  const a = num('btu-area');
  const area = Number.isNaN(a) ? AREA[1] : entre(a, AREA[0], AREA[1]);
  return { personas: [1, entre(Math.floor(area / 2), 1, 30)] as [number, number], equipos: [0, entre(Math.floor(area / 3), 1, 20)] as [number, number] };
};
// Consumo: el tipo de aire manda sobre el SEER. Convencional: 8–16. Inverter: 14–30. Sin tipo elegido no hay SEER que escribir.
const limSeer = (tipo: string): [number, number] | null => (tipo === 'conv' ? [8, 16] : tipo === 'inv' ? [14, 30] : null);
const RANGOS_FIJOS: Record<string, [number, number]> = { 'btu-area': AREA, 'c-horas': [1, 24], 'c-dias': [1, 31], 'c-base': [0, 3000] };
const TAMANOS = [9000, 12000, 18000, 24000, 36000, 48000, 60000];
const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
const calcBtu = () => {
  const area = num('btu-area'), lim = limBtu(), personas = entre(num('btu-personas') || 1, ...lim.personas), equipos = entre(num('btu-equipos') || 0, ...lim.equipos);
  const vacio = document.getElementById('btu-vacio')!, res = document.getElementById('btu-res')!;
  if (!(area >= AREA[0])) { vacio.textContent = Number.isNaN(area) ? 'Escribe el área de tu espacio y verás aquí el aire recomendado.' : 'Escribe un área de al menos 4 m².'; vacio.classList.remove('hidden'); res.classList.add('hidden'); return; }
  const opEsp = (document.getElementById('btu-espacio') as HTMLSelectElement).selectedOptions[0];
  const cocina = parseFloat(opEsp.dataset.recargo || '0');
  const sol = parseFloat((document.getElementById('btu-sol') as HTMLSelectElement).value);
  const porArea = area * 600, porPersonas = Math.max(0, personas - 2) * 600, porEquipos = equipos * 400;
  const estimado = (porArea + porPersonas + porEquipos + cocina) * sol;
  const rec = TAMANOS.find((t) => t * 1.05 >= estimado) ?? 60000;
  vacio.classList.add('hidden'); res.classList.remove('hidden');
  document.getElementById('btu-rec')!.textContent = fmt(rec);
  document.getElementById('btu-ton')!.textContent = `≈ ${(rec / 12000).toLocaleString('es-DO', { maximumFractionDigits: 1 })} tonelada${rec === 12000 ? '' : 's'} de refrigeración`;
  document.getElementById('btu-est')!.textContent = `Tu espacio necesita unos ${fmt(estimado)} BTU. Recomendamos el tamaño de aire igual o superior más cercano.`;
  // Cálculo explicado paso a paso, con los números del cliente
  const partes = [`${area} m² × 600 = ${fmt(porArea)}`];
  if (porPersonas) partes.push(`${personas - 2} persona${personas - 2 === 1 ? '' : 's'} extra × 600 = ${fmt(porPersonas)}`);
  if (porEquipos) partes.push(`${equipos} equipo${equipos === 1 ? '' : 's'} × 400 = ${fmt(porEquipos)}`);
  if (cocina) partes.push(`cocina = ${fmt(cocina)}`);
  document.getElementById('btu-calculo')!.textContent = `(${partes.join(' + ')})${sol !== 1 ? ` × ${sol} de sol` : ''} = ${fmt(estimado)} BTU`;
  const m2Tipico = parseFloat(opEsp.dataset.m2 || '0');
  document.getElementById('btu-nota')!.textContent = m2Tipico && Math.abs(area - m2Tipico) < 0.01
    ? `Calculado con un espacio típico de ${m2Tipico} m². Si el tuyo es más grande, aumenta los m² arriba (si es más pequeño, redúcelos): el aire recomendado cambia con el tamaño.`
    : 'Calculado con los m² que indicaste. Si el espacio es más grande, aumenta los m²; recuerda que la regla supone techo de altura normal (unos 2.5 m).';
  const aviso = document.getElementById('btu-aviso')!;
  const grande = estimado > 36000;
  aviso.classList.toggle('hidden', !grande);
  if (grande) aviso.textContent = 'Para un espacio tan grande suele convenir más de un equipo o un sistema distinto. Cotiza con nosotros para evaluarlo.';
  const cta = document.getElementById('btu-cta') as HTMLElement;
  const detalle = `Quiero cotizar un aire de ${fmt(rec)} BTU (espacio de ${area} m², ${personas} persona${personas === 1 ? '' : 's'}).`;
  cta.setAttribute('href', '/reservar/?categoria=climatizacion&servicio=' + encodeURIComponent('Instalación de aires') + '&detalle=' + encodeURIComponent(detalle));
};
document.getElementById('btu-espacio')?.addEventListener('change', () => {
  const m2 = (document.getElementById('btu-espacio') as HTMLSelectElement).selectedOptions[0].dataset.m2;
  const ar = document.getElementById('btu-area') as HTMLInputElement;
  if (m2) ar.value = m2;
  else { ar.value = ''; ar.focus(); }
});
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
// El costo usa la tarifa ESCALONADA (src/datos/tarifa.ts): lo que cuesta el aire es la diferencia entre la factura con aire y sin él,
// porque cada kWh se cobra según el tramo en que cae (depende de cuánto consume ya la casa).
const SEER_CONV = 13, SEER_INV = 18;
const calcConsumo = () => {
  const btu = num('c-btu'), horas = entre(num('c-horas'), 0, 24), dias = entre(num('c-dias'), 0, 31);
  const base = Math.max(0, num('c-base') || 0);
  if (!(horas > 0 && dias > 0)) return;
  const tipo = (document.getElementById('c-tipo') as HTMLSelectElement).value as '' | 'inv' | 'conv';
  const rs = limSeer(tipo), seerPropio = num('c-seer');
  const propio = rs && seerPropio >= rs[0] && seerPropio <= rs[1] ? seerPropio : 0;
  // El SEER propio solo aplica al tipo elegido; sin tipo elegido no se sabe a cuál pertenece.
  const seerConv = tipo === 'conv' && propio ? propio : SEER_CONV;
  const seerInv = tipo === 'inv' && propio ? propio : SEER_INV;
  const kwh = (seer: number) => (btu * horas * dias) / (seer * 1000);
  const conv = kwh(seerConv), inv = kwh(seerInv);
  const costoAire = (k: number) => costoFactura(base + k) - costoFactura(base);
  const set = (id: string, v: string) => (document.getElementById(id)!.textContent = v);
  set('c-conv-seer', String(seerConv)); set('c-inv-seer', String(seerInv));
  set('c-conv-kwh', fmt(conv)); set('c-inv-kwh', fmt(inv));
  for (const [id, mio] of [['conv', tipo === 'conv'], ['inv', tipo === 'inv']] as const) {
    document.getElementById(`c-${id}-tu`)!.classList.toggle('hidden', !mio);
    document.getElementById(`c-${id}-card`)!.classList.toggle('ring-2', mio);
    document.getElementById(`c-${id}-card`)!.classList.toggle('ring-amarillo', mio);
  }
  set('c-conv-rd', `≈ RD$ ${fmt(costoAire(conv))} al mes`);
  set('c-inv-rd', `≈ RD$ ${fmt(costoAire(inv))} al mes`);
  const ahorro = Math.max(0, costoAire(conv) - costoAire(inv));
  const dif = document.getElementById('c-dif')!;
  dif.classList.remove('hidden');
  const kRd = fmt(ahorro);
  const brecha = costoAire(conv) - costoAire(inv); // >0: el inverter cuesta menos; <0: el convencional cuesta menos
  dif.textContent = Math.abs(brecha) < 1
    ? (tipo === 'conv'
        ? `Con ese SEER tu aire gasta lo mismo que un inverter típico (SEER ${SEER_INV}): no habría ahorro cambiando.`
        : tipo === 'inv'
          ? `Con ese SEER tu inverter gasta lo mismo que un convencional típico (SEER ${SEER_CONV}).`
          : 'Con estos datos los dos aires gastan lo mismo.')
    : brecha < 0
      ? (tipo === 'conv'
          ? `Con ese SEER tu aire gasta unos RD$ ${fmt(-brecha)} al mes menos que un inverter típico (SEER ${SEER_INV}).`
          : `Con ese SEER tu inverter gasta unos RD$ ${fmt(-brecha)} al mes más que un convencional típico (SEER ${SEER_CONV}).`)
      : tipo === 'conv'
        ? `Un aire inverter típico (SEER ${SEER_INV}) te ahorraría unos RD$ ${kRd} al mes frente al tuyo.`
        : tipo === 'inv'
          ? `Frente a un aire convencional típico (SEER ${SEER_CONV}), tu inverter te ahorra unos RD$ ${kRd} al mes.`
          : `Con tu uso, un inverter podría ahorrarte unos RD$ ${kRd} al mes frente a uno convencional.`;
  // Tramo en que cae la casa con el aire (el que se está pagando por el último kWh)
  const elegido = tipo === 'conv' ? conv : tipo === 'inv' ? inv : conv;
  const total = base + elegido;
  // Desglose de la factura de energía CON el aire (una tarjeta por tipo de aire, o solo la elegida).
  // Cada tarjeta tiene dos partes bien separadas: 1) DETALLE por escalón y 2) RESUMEN con los totales.
  const caja = document.getElementById('c-desglose')!;
  const tablas: [string, number][] = tipo === 'conv' ? [['Tu aire convencional', conv]] : tipo === 'inv' ? [['Tu aire inverter', inv]] : [['Con aire convencional', conv], ['Con aire inverter', inv]];
  const dinero = (n: number) => 'RD$ ' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const el = (tag: string, clase: string, txt = '') => { const e = document.createElement(tag); e.className = clase; if (txt) e.textContent = txt; return e; };
  caja.replaceChildren(...tablas.map(([titulo, k]) => {
    const sec = el('div', 'rounded-lg bg-white/10 p-4');
    sec.append(el('p', 'font-bold', titulo), el('p', 'text-xs text-white/70', `Consumo de la casa con el aire: ${fmt(base + k)} kWh al mes`));

    // 1) Detalle: cómo se cobra cada escalón
    sec.append(el('p', 'dato-etiqueta mt-4 !text-amarillo', 'Detalle por escalón'));
    const tabla = el('table', 'num mt-1 w-full text-left text-xs sm:text-sm');
    const cab = el('tr', 'text-white/60');
    ['Escalón (kWh)', 'Usados', 'RD$ / kWh', 'Subtotal'].forEach((c, i) => cab.append(el('th', 'py-1 font-normal' + (i ? ' text-right' : ''), c)));
    const thead = el('thead', ''); thead.append(cab); tabla.append(thead);
    const tbody = el('tbody', '');
    const fila = (celdas: string[], clase = '', negrita = false) => {
      const tr = el('tr', clase);
      celdas.forEach((c, i) => tr.append(el('td', 'py-1' + (i ? ' text-right' : '') + (negrita ? ' font-bold' : ''), c)));
      tbody.append(tr);
    };
    let energia = 0;
    for (const f of desgloseEnergia(base + k)) {
      const rango = f.hasta === Infinity ? `${f.desde + 1} o más` : `${f.desde === 0 ? 0 : f.desde + 1}–${f.hasta}`;
      energia += f.subtotal;
      fila([rango, fmt(f.kwh), f.precio.toFixed(2), f.subtotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })], 'border-t border-white/10');
    }
    fila(['Energía', '', '', energia.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })], 'border-t border-white/25 text-white/80');
    fila(['Cargo fijo', '', '', cargoFijo(base + k).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })], 'text-white/80');
    tabla.append(tbody); sec.append(tabla);

    // 2) Resumen: los tres totales, aparte y más grandes
    const total = costoFactura(base + k), sinAire = costoFactura(base);
    const resumen = el('div', 'mt-4 rounded-lg bg-azul-noche/70 p-3 ring-1 ring-white/15');
    resumen.append(el('p', 'dato-etiqueta !text-amarillo', 'Resumen'));
    const linea = (txt: string, valor: string, fuerte = false) => {
      const d = el('div', 'mt-1.5 flex items-baseline justify-between gap-3 ' + (fuerte ? 'border-t border-white/20 pt-2 text-base font-bold text-amarillo' : 'text-sm text-white/85'));
      d.append(el('span', 'min-w-0', txt), el('span', 'num shrink-0 whitespace-nowrap', valor));
      resumen.append(d);
    };
    linea('Factura con el aire', dinero(total));
    linea(`Factura sin el aire (${fmt(base)} kWh)`, '− ' + dinero(sinAire));
    linea('Lo que cuesta el aire al mes', dinero(total - sinAire), true);
    sec.append(resumen);
    return sec;
  }));
  set('c-escalon', `Con el aire tu casa consumiría unos ${fmt(total)} kWh al mes, y cada kWh extra se te cobra a RD$ ${precioMarginal(total).toFixed(2)}.`);
};
['c-btu', 'c-tipo', 'c-seer', 'c-horas', 'c-dias', 'c-base'].forEach((id) => document.getElementById(id)?.addEventListener('input', calcConsumo));
calcConsumo();

// ---- Aplicación de los rangos a los controles ----
// Mientras se escribe solo se actualizan min/max y las ayudas (el cálculo ya recorta con esos rangos, así no se pisa un valor a medio escribir).
// Al terminar (change) los valores fuera de rango se ajustan, y el SEER se borra si deja de ser válido para el tipo elegido.
const campo = (id: string) => document.getElementById(id) as HTMLInputElement;
const seer = campo('c-seer'), ayuda = document.getElementById('c-seer-ayuda')!;
const tipoSel = document.getElementById('c-tipo') as HTMLSelectElement;
const textoAyudaBase = 'El SEER viene en la etiqueta del aire.';
const setRango = (id: string, [min, max]: [number, number]) => { const el = campo(id); el.min = String(min); el.max = String(max); };
const aplicarLimites = () => {
  for (const [id, r] of Object.entries(RANGOS_FIJOS)) setRango(id, r);
  const l = limBtu();
  setRango('btu-personas', l.personas); setRango('btu-equipos', l.equipos);
  document.getElementById('btu-personas-max')!.textContent = `(máx. ${l.personas[1]})`;
  document.getElementById('btu-equipos-max')!.textContent = `(máx. ${l.equipos[1]})`;
  const rs = limSeer(tipoSel.value);
  seer.disabled = !rs;
  if (rs) { setRango('c-seer', rs); seer.placeholder = `Ej.: ${tipoSel.value === 'conv' ? 13 : 18}`; }
  else { seer.removeAttribute('min'); seer.removeAttribute('max'); seer.placeholder = 'Elige el tipo'; }
  const v = parseFloat(seer.value), fuera = !!rs && !Number.isNaN(v) && (v < rs[0] || v > rs[1]);
  ayuda.textContent = !rs ? 'Elige primero el tipo de aire para poder escribir su SEER.'
    : fuera ? `Para un aire ${tipoSel.value === 'conv' ? 'convencional' : 'inverter'} el SEER va de ${rs[0]} a ${rs[1]}; mientras tanto usamos el valor típico.`
    : `${textoAyudaBase} En un aire ${tipoSel.value === 'conv' ? 'convencional' : 'inverter'} va de ${rs[0]} a ${rs[1]}. Si lo dejas vacío usamos un valor típico.`;
  ayuda.classList.toggle('font-bold', fuera || !rs);
  ayuda.classList.toggle('text-red-700', fuera);
};
const ajustarValores = () => {
  document.querySelectorAll<HTMLInputElement>('[data-panel] input[type=number]').forEach((el) => {
    const v = parseFloat(el.value);
    if (Number.isNaN(v) || el.disabled) return;
    const min = el.min === '' ? -Infinity : parseFloat(el.min), max = el.max === '' ? Infinity : parseFloat(el.max);
    const a = entre(v, min, max);
    if (a !== v) el.value = String(a);
  });
};
const refrescar = () => { aplicarLimites(); calcBtu(); calcConsumo(); };
document.querySelectorAll('[data-panel] input, [data-panel] select').forEach((el) => {
  el.addEventListener('input', refrescar);
  el.addEventListener('change', () => {
    // Al cambiar el tipo de aire, un SEER que ya no encaja se borra en vez de inventar otro valor.
    if (el === tipoSel) { const rs = limSeer(tipoSel.value), v = parseFloat(seer.value); if (!rs || (!Number.isNaN(v) && (v < rs[0] || v > rs[1]))) seer.value = ''; }
    aplicarLimites(); ajustarValores(); refrescar();
  });
});
refrescar();
