// pruebas.js
const ventas = require('./ventas');
const {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
} = require('./analitica');

const unSoloElemento = [ventas[0]]; // id:1, Medellín, 2 × 42000 = 84000
const vacio = [];

function bloque(nombre, arr) {
  console.log(`\n=== ${nombre} ===`);
  console.log('totalVendido      :', totalVendido(arr));
  console.log('unidadesVendidas  :', unidadesVendidas(arr));
  console.log('ventaMayor        :', ventaMayor(arr));
  console.log('ticketPromedio    :', ticketPromedio(arr));
  console.log('ventasPorCiudad Medellín:', ventasPorCiudad(arr, '  MEDELLÍN '));
  console.log('ventasPorCiudad Bogotá  :', ventasPorCiudad(arr, 'bogotá'));
}

bloque('Arreglo completo', ventas);
bloque('Un solo elemento', unSoloElemento);
bloque('Arreglo vacío', vacio);