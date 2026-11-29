// src/tiemposRecurrentes.js
const { generarVentasNo } = require('./generador');
const { clientesRecurrentes } = require('./recurrentes');

const tamanos = [1000, 2000, 4000, 8000, 16000];
const filas = [];

for (const n of tamanos) {
  const ventas = generarVentasNo(n);
  const etiqueta = `n=${n}`;
  console.time(etiqueta);
  clientesRecurrentes(ventas);
  console.timeEnd(etiqueta);
  filas.push({ n });
}

console.table(filas);