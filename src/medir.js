// src/medir.js
const { generarVentasNo } = require('./generador');
const {
  totalVendidoInst,
  ventaMayorInst,
  totalPorCiudadInst,
  primeraVenta,
} = require('./instrumentadas');

const tamanos = [100, 1000, 10000, 100000];
const filas = [];

for (const n of tamanos) {
  const ventas = generarVentasNo(n);

  const c1 = { operaciones: 0 };
  totalVendidoInst(ventas, c1);

  const c2 = { operaciones: 0 };
  ventaMayorInst(ventas, c2);

  const c3 = { operaciones: 0 };
  totalPorCiudadInst(ventas, 'Medellín', c3);

  const c4 = { operaciones: 0 };
  primeraVenta(ventas, c4);

  filas.push({
    n,
    totalVendido: c1.operaciones,
    ventaMayor: c2.operaciones,
    totalPorCiudad: c3.operaciones,
    primeraVenta: c4.operaciones,
  });
}

console.table(filas);