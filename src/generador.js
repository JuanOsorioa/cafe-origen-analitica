// src/generador.js

const PRODUCTOS = [
  'Origen Huila 500 g',
  'Origen Nariño 250 g',
  'Prensa francesa',
  'Origen Sierra 500 g',
  'Molino manual',
];
const CIUDADES = ['Medellín', 'Bogotá', 'Cali', 'Pereira'];
const PRECIOS = {
  'Origen Huila 500 g': 42000,
  'Origen Nariño 250 g': 26000,
  'Prensa francesa': 95000,
  'Origen Sierra 500 g': 45000,
  'Molino manual': 120000,
};

/**
 * Genera n ventas con la misma estructura del Día 1.
 * Cliente entre 1 y n/3 clientes distintos (mínimo 1).
 */
function generarVentasNo(n) {
  const clientesDistintos = Math.max(1, Math.floor(n / 3));
  const ventas = [];
  for (let i = 0; i < n; i++) {
    const producto = PRODUCTOS[Math.floor(Math.random() * PRODUCTOS.length)];
    const ciudad = CIUDADES[Math.floor(Math.random() * CIUDADES.length)];
    const cliente = 'C' + String(1 + Math.floor(Math.random() * clientesDistintos)).padStart(2, '0');
    const cantidad = 1 + Math.floor(Math.random() * 5); // 1..5
    const precio = PRECIOS[producto];
    const id = i + 1;
    ventas.push({
      id,
      fecha: '2026-09-01',
      cliente,
      producto,
      ciudad,
      cantidad,
      precio,
    });
  }
  return ventas;
}

module.exports = { generarVentasNo };