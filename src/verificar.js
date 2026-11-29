// src/verificar.js
const ventas = require('../ventas');
const {
  totalVendido,
  unidadesVendidas,
  ventasPorCiudad,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
  ticketPromedio,
} = require('../analitica');

function comparar(nombre, a, b) {
  const ok = JSON.stringify(a) === JSON.stringify(b);
  console.log(`${ok ? 'OK' : 'DIFERENTE'}  ${nombre}  ciclo=${a}  metodo=${b}`);
  return ok;
}

console.log('=== Pares ciclo vs. método ===');
comparar('totalVendido', totalVendido(ventas), totalVendidoM(ventas));
comparar('unidadesVendidas', unidadesVendidas(ventas), unidadesVendidasM(ventas));
comparar(
  'ventasPorCiudad(Medellín)',
  ventasPorCiudad(ventas, 'Medellín'),
  ventasPorCiudadM(ventas, 'Medellín')
);
comparar(
  'ventasPorCiudad(bogotá )',
  ventasPorCiudad(ventas, 'bogotá '),
  ventasPorCiudadM(ventas, 'bogotá ')
);

console.log('\n=== totalPorCiudad ===');
console.log(totalPorCiudad(ventas));

console.log('\n=== unidadesPorProducto ===');
console.log(unidadesPorProducto(ventas));

console.log('\n=== topProductosPorValor(ventas, 3) ===');
console.log(topProductosPorValor(ventas, 3));

console.log('\n=== Día sin ventas y ticket ===');
const diaSinVentas = '2026-09-07';
console.log('ventasDelDia(2026-09-07):', ventasDelDia(ventas, diaSinVentas));
console.log('ticketPromedio(día sin ventas):', ticketPromedio(ventasDelDia(ventas, diaSinVentas)));