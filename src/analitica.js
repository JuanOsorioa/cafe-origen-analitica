// analitica.js

function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
  let total = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
    }
  }
  return total;
}

function unidadesVendidas(ventas) {
  let total = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += venta.cantidad;
    }
  }
  return total;
}

function ventaMayor(ventas) {
  let mayorIngreso = 0;
  let ventaMayorRegistro = null;
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      const ingreso = valorVenta(venta);
      if (ingreso > mayorIngreso) {
        mayorIngreso = ingreso;
        ventaMayorRegistro = venta;
      }
    }
  }
  return ventaMayorRegistro;
}

/**
 * Ticket promedio = total vendido / cantidad de ventas válidas (cantidad > 0).
 * Con arreglo vacío o sin ventas válidas devuelve 0 (evita división por cero).
 */
function ticketPromedio(ventas) {
  let suma = 0;
  let validas = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      suma += valorVenta(venta);
      validas += 1;
    }
  }
  if (validas === 0) return 0;
  return suma / validas;
}

/**
 * Total vendido en una ciudad. La comparación normaliza texto:
 * trim + toLowerCase, para unificar 'medellín' y 'Medellín'.
 * Con arreglo vacío o ciudad sin ventas devuelve 0.
 */
function ventasPorCiudad(ventas, ciudad) {
  const objetivo = String(ciudad).trim().toLowerCase();
  let total = 0;
  for (const venta of ventas) {
    const ciudadVenta = String(venta.ciudad).trim().toLowerCase();
    if (ciudadVenta === objetivo && venta.cantidad > 0) {
      total += valorVenta(venta);
    }
  }
  return total;
}

module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
};