// src/reporte.js
const ventas = require('../ventas');
const {
  totalVendido,
  unidadesVendidas,
  ticketPromedio,
  ventaMayor,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
} = require('../analitica');

const fmtCOP = (n) => `$ ${Number(n).toLocaleString('es-CO')}`;
const linea = (char = '=') => console.log(char.repeat(60));

function resumenGeneral() {
  linea();
  console.log('  CAFÉ ORIGEN — REPORTE GENERAL v0.1');
  linea();
  console.log(`Total vendido      : ${fmtCOP(totalVendido(ventas))}`);
  console.log(`Unidades vendidas  : ${unidadesVendidas(ventas)}`);
  console.log(`Ticket promedio    : ${fmtCOP(ticketPromedio(ventas))}`);
  const mayor = ventaMayor(ventas);
  console.log(
    `Venta más grande   : ${mayor ? `id ${mayor.id} — ${mayor.producto} (${fmtCOP(mayor.cantidad * mayor.precio)})` : 'sin ventas'}`
  );
  console.log();
}

function seccionCiudades() {
  linea('-');
  console.log('  VENTAS POR CIUDAD');
  linea('-');
  const porCiudad = totalPorCiudad(ventas);
  const filas = Object.entries(porCiudad).map(([ciudad, total]) => ({
    Ciudad: ciudad,
    Total: fmtCOP(total),
  }));
  console.table(filas);
  console.log(`Ciudades distintas: ${filas.length}`);
  console.log();
}

function seccionProductos() {
  linea('-');
  console.log('  UNIDADES POR PRODUCTO');
  linea('-');
  const porProducto = unidadesPorProducto(ventas);
  const filas = Object.entries(porProducto).map(([producto, unidades]) => ({
    Producto: producto,
    Unidades: unidades,
  }));
  console.table(filas);
  console.log();
}

function seccionTop3() {
  linea('-');
  console.log('  TOP 3 PRODUCTOS POR VALOR GENERADO');
  linea('-');
  const top = topProductosPorValor(ventas, 3);
  top.forEach((item, i) => {
    console.log(`  ${i + 1}. ${item.producto.padEnd(22)} ${fmtCOP(item.valor)}`);
  });
  console.log();
}

function resumenDia(fecha) {
  const delDia = ventasDelDia(ventas, fecha);
  const totalDia = delDia.reduce((acc, v) => acc + v.cantidad * v.precio, 0);
  const unidadesDia = delDia.reduce((acc, v) => acc + v.cantidad, 0);
  const ticketDia = delDia.length > 0 ? totalDia / delDia.length : 0;

  linea('-');
  console.log(`  RESUMEN DEL DÍA ${fecha}`);
  linea('-');
  if (delDia.length === 0) {
    console.log('  Sin ventas registradas para esta fecha.');
  } else {
    console.log(`  Transacciones : ${delDia.length}`);
    console.log(`  Unidades      : ${unidadesDia}`);
    console.log(`  Total del día : ${fmtCOP(totalDia)}`);
    console.log(`  Ticket del día: ${fmtCOP(ticketDia)}`);
  }
  console.log();
}

resumenGeneral();
seccionCiudades();
seccionProductos();
seccionTop3();
resumenDia('2026-09-03'); // día con ventas
resumenDia('2026-09-07'); // día sin ventas