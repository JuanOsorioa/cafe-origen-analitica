// src/instrumentadas.js

// Contador: objeto por referencia { operaciones: 0 }
function contar(contador, k = 1) {
  contador.operaciones += k;
}

// Total vendido instrumentado: O(n)
function totalVendidoInst(ventas, contador) {
  let total = 0;
  for (const venta of ventas) {
    contar(contador); // visita
    if (venta.cantidad > 0) {
      contar(contador); // comparación
      total += venta.cantidad * venta.precio;
    }
  }
  return total;
}

// Venta mayor instrumentada: O(n)
function ventaMayorInst(ventas, contador) {
  let mayor = 0;
  let registro = null;
  for (const venta of ventas) {
    contar(contador); // visita
    if (venta.cantidad > 0) {
      contar(contador); // comparación
      const ingreso = venta.cantidad * venta.precio;
      if (ingreso > mayor) {
        contar(contador); // comparación de máximo
        mayor = ingreso;
        registro = venta;
      }
    }
  }
  return registro;
}

// Total por ciudad instrumentado: O(n) por ciudad consultada
function totalPorCiudadInst(ventas, ciudad, contador) {
  const objetivo = String(ciudad).trim().toLowerCase();
  let total = 0;
  for (const venta of ventas) {
    contar(contador); // visita
    const ciudadVenta = String(venta.ciudad).trim().toLowerCase();
    if (ciudadVenta === objetivo && venta.cantidad > 0) {
      contar(contador); // comparación
      total += venta.cantidad * venta.precio;
    }
  }
  return total;
}

// Complejidad constante: O(1)
function primeraVenta(ventas, contador) {
  contar(contador); // una sola visita
  return ventas.length > 0 ? ventas[0] : null;
}

module.exports = {
  totalVendidoInst,
  ventaMayorInst,
  totalPorCiudadInst,
  primeraVenta,
};