// Tarifa eléctrica residencial (BTS1) de EDEESTE, columna «Tarifa de transición» del pliego de la Resolución SIE-176-2025-TF
// (PDF «Tarifa UR EDEESTE, enero–marzo 2026», descargado de edeeste.com.do/inicio/aprende-con-edeeste/tarifa-vigente/).
// Es ESCALONADA: cada kWh se cobra según el tramo en que cae. Es el último pliego publicado en esa página; se actualiza cada trimestre:
// cambiar `vigencia`, los tramos y el cargo fijo aquí y las calculadoras se ajustan solas. No incluye impuestos de la factura.
// La misma tabla trae una «Tarifa de referencia» de RD$ 15.47 por kWh en todos los tramos y RD$ 58.21 de cargo fijo (no es la que se usa aquí).
export const TARIFA_ENERGIA = {
  distribuidora: 'EDEESTE',
  vigencia: 'último pliego publicado (enero–marzo 2026, Res. SIE-176-2025-TF)',
  // `hasta` = kWh mensuales donde termina el tramo (el último no tiene tope).
  tramos: [
    { desde: 0, hasta: 200, precio: 6.17 },
    { desde: 200, hasta: 300, precio: 8.71 },
    { desde: 300, hasta: 700, precio: 13.04 },
    { desde: 700, hasta: Infinity, precio: 13.26 },
  ],
};

// Costo mensual (RD$) de consumir `kwh`, sumando cada tramo.
export const costoEnergia = (kwh: number) =>
  TARIFA_ENERGIA.tramos.reduce((total, t) => total + Math.max(0, Math.min(kwh, t.hasta) - t.desde) * t.precio, 0);

// Precio del último kWh consumido (el del tramo en que termina el consumo).
export const precioMarginal = (kwh: number) =>
  (TARIFA_ENERGIA.tramos.find((t) => kwh <= t.hasta) ?? TARIFA_ENERGIA.tramos[TARIFA_ENERGIA.tramos.length - 1]).precio;

// Desglose por tramo: cuántos kWh caen en cada escalón, a qué precio y cuánto suma.
export const desgloseEnergia = (kwh: number) =>
  TARIFA_ENERGIA.tramos
    .map((t) => {
      const kwhTramo = Math.max(0, Math.min(kwh, t.hasta) - t.desde);
      return { desde: t.desde, hasta: t.hasta, precio: t.precio, kwh: kwhTramo, subtotal: kwhTramo * t.precio };
    })
    .filter((f) => f.kwh > 0);

// Cargo fijo mensual (RD$): depende del consumo del mes (0–100 kWh o 101 en adelante).
export const CARGO_FIJO = [
  { hasta: 100, monto: 41.34 },
  { hasta: Infinity, monto: 127.83 },
];
export const cargoFijo = (kwh: number) => (CARGO_FIJO.find((c) => kwh <= c.hasta) ?? CARGO_FIJO[CARGO_FIJO.length - 1]).monto;

// Factura de energía = energía por tramos + cargo fijo (sin impuestos).
export const costoFactura = (kwh: number) => costoEnergia(kwh) + cargoFijo(kwh);
