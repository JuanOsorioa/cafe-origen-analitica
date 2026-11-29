// src/totalCiudad.js

/**
 * Versión cadena: map → filter → map → reduce.
 * 4 recorridos completos, 3 arreglos intermedios.
 * Tiempo O(n), espacio O(n).
 */
function totalCiudadCadena(ventas, ciudad) {
  const objetivo = String(ciudad).trim().toLowerCase();
  return ventas
    .map((v) => ({ ...v, ciudadNorm: String(v.ciudad).trim().toLowerCase() }))
    .filter((v) => v.ciudadNorm === objetivo && v.cantidad > 0)
    .map((v) => v.cantidad * v.precio)
    .reduce((acc, valor) => acc + valor, 0);
}

/**
 * Versión una pasada: un solo ciclo, sin arreglos intermedios.
 * Tiempo O(n), espacio O(1).
 */
function totalCiudadUnaPasada(ventas, ciudad) {
  const objetivo = String(ciudad).trim().toLowerCase();
  let total = 0;
  for (const venta of ventas) {
    const ciudadVenta = String(venta.ciudad).trim().toLowerCase();
    if (ciudadVenta === objetivo && venta.cantidad > 0) {
      total += venta.cantidad * venta.precio;
    }
  }
  return total;
}

module.exports = { totalCiudadCadena, totalCiudadUnaPasada };