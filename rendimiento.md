# Informe de rendimiento — Motor Café Origen v0.2

## Tabla de funciones

| Función | Qué hace | Tiempo | Espacio | Justificación | Medición con 10.000 ventas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `valorVenta` | cantidad × precio | O(1) | O(1) | Operación aritmética | — |
| `totalVendido` | suma ingresos válidos | O(n) | O(1) | Un ciclo | (pegar ops) |
| `unidadesVendidas` | suma unidades válidas | O(n) | O(1) | Un ciclo | (pegar ops) |
| `ventaMayor` | máximo ingreso | O(n) | O(1) | Un ciclo | (pegar ops) |
| `ticketPromedio` | total / válidas | O(n) | O(1) | Un ciclo | (pegar ops) |
| `ventasPorCiudad` | total por ciudad | O(n) | O(1) | Un ciclo | (pegar ops) |
| `ventasDelDia` | filtra por fecha | O(n) | O(k) | filter, k = ventas del día | — |
| `totalPorCiudad` | agrupa por ciudad | O(n) | O(ciudades) | reduce con diccionario | — |
| `unidadesPorProducto` | agrupa por producto | O(n) | O(productos) | reduce con diccionario | — |
| `topProductosPorValor` | top k por valor | O(n + p log p) | O(p) | reduce + sort | — |
| `totalCiudadCadena` | versión cadena | O(n) | O(n) | 4 recorridos, 3 arreglos | — |
| `totalCiudadUnaPasada` | versión 1 ciclo | O(n) | O(1) | 1 recorrido | — |
| `clientesRecurrentes` | clientes con >1 compra | O(n²) | O(r) | ciclos anidados + includes | (pegar tiempo) |

## Proyección para 1.000.000 de ventas

- Funciones O(n): `t(1e6) ≈ t(1e4) × 100`.
- `clientesRecurrentes` O(n²): `t(1e6) ≈ t(16000) × (1000000/16000)²`.
- (Rellenar con las mediciones reales de la bitácora.)

## Riesgos (de mayor a menor)

1. **`clientesRecurrentes`** — O(n²). Es el mayor riesgo: al duplicar datos, el tiempo se cuadruplica.
2. **`topProductosPorValor`** — O(n + p log p). Riesgo medio si crece el catálogo.
3. **`totalCiudadCadena`** — O(n) tiempo pero O(n) espacio. Riesgo de memoria.
4. **Funciones O(n) con O(1)** — riesgo bajo.

## Plan de optimización (para `clientesRecurrentes`)

- **Trabajo repetido:** para cada par (i, j) se compara el mismo cliente muchas veces; además `includes` recorre `recurrentes` en cada coincidencia.
- **Información a guardar:** un diccionario `{ cliente: conteo }` en una sola pasada. Si `conteo >= 2`, es recurrente.
- **Resultado esperado:** bajar de O(n²) a O(n) en tiempo y O(clientes) en espacio, sin cambiar el resultado.