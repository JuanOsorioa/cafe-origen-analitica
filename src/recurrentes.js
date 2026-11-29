// src/recurrentes.js

/**
 * Versión original del compañero: ciclos anidados + includes → O(n² · k) en el peor caso.
 * Devuelve los clientes que compraron más de una vez.
 */
function clientesRecurrentes(ventas) {
  const recurrentes = [];
  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      if (
        ventas[i].cliente === ventas[j].cliente &&
        !recurrentes.includes(ventas[i].cliente)
      ) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }
  return recurrentes;
}

module.exports = { clientesRecurrentes };