// analitica.js

function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

// ===== Versiones con ciclo =====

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

// ===== Versiones con métodos =====

function totalVendidoM(ventas) {
  return ventas
    .filter((venta) => venta.cantidad > 0)
    .map((venta) => valorVenta(venta))
    .reduce((acum, valor) => acum + valor, 0);
}

function unidadesVendidasM(ventas) {
  return ventas
    .filter((venta) => venta.cantidad > 0)
    .reduce((acum, venta) => acum + venta.cantidad, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
  const objetivo = String(ciudad).trim().toLowerCase();
  return ventas
    .filter(
      (venta) =>
        String(venta.ciudad).trim().toLowerCase() === objetivo &&
        venta.cantidad > 0
    )
    .map((venta) => valorVenta(venta))
    .reduce((acum, valor) => acum + valor, 0);
}

// ===== Agrupaciones y rankings =====

function totalPorCiudad(ventas) {
  const acumulado = ventas
    .filter((venta) => venta.cantidad > 0)
    .reduce((acc, venta) => {
      const clave = String(venta.ciudad).trim().toLowerCase();
      acc[clave] = (acc[clave] || 0) + valorVenta(venta);
      return acc;
    }, {});

  const resultado = {};
  for (const [clave, total] of Object.entries(acumulado)) {
    const legible = clave.charAt(0).toUpperCase() + clave.slice(1);
    resultado[legible] = total;
  }
  return resultado;
}

function unidadesPorProducto(ventas) {
  return ventas
    .filter((venta) => venta.cantidad > 0)
    .reduce((acc, venta) => {
      const clave = venta.producto;
      acc[clave] = (acc[clave] || 0) + venta.cantidad;
      return acc;
    }, {});
}

function topProductosPorValor(ventas, k) {
  const acumulado = ventas
    .filter((venta) => venta.cantidad > 0)
    .reduce((acc, venta) => {
      const clave = venta.producto;
      acc[clave] = (acc[clave] || 0) + valorVenta(venta);
      return acc;
    }, {});

  const lista = Object.entries(acumulado).map(([producto, valor]) => ({
    producto,
    valor,
  }));

  const ordenada = [...lista].sort((a, b) => b.valor - a.valor);

  return ordenada.slice(0, k);
}

// ===== NUEVO: ventas del día =====

/**
 * Devuelve las ventas efectivas (cantidad > 0) de una fecha exacta YYYY-MM-DD.
 * Si no hay ventas ese día, devuelve un arreglo vacío (nunca undefined).
 */
function ventasDelDia(ventas, fecha) {
  return ventas.filter(
    (venta) => venta.fecha === fecha && venta.cantidad > 0
  );
}

module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
};