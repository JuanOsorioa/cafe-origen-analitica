# Bitacora

## Diccionario de datos

| Propiedad | Tipo | Significado |
| :--- | :--- | :--- |
| `id` | `Number` | Identificador numérico único de cada registro de venta (del `1` al `12`). |
| `fecha` | `String` (ISO `YYYY-MM-DD`) | Fecha en la que se realizó la transacción (del `2026-09-01` al `2026-09-06`). |
| `cliente` | `String` | Código identificador del cliente que efectuó la compra (`C01` a `C08`). |
| `producto` | `String` | Nombre descriptivo del producto vendido o de referencia (`Origen Huila 500 g`, `Origen Nariño 250 g`, `Prensa francesa`, `Origen Sierra 500 g`, `Molino manual`). |
| `ciudad` | `String` | Ciudad de la venta o destino (`Medellín`, `Bogotá`, `Cali`, `Pereira`; presenta minúscula inicial en el registro `5`: `medellín`). |
| `cantidad` | `Number` | Cantidad de unidades del producto asociadas al registro (enteros; incluye `0` en el registro `8`). |
| `precio` | `Number` | Valor unitario del producto en pesos (`COP`). |


## Casos borde detectados

1. **Inconsistencia de capitalización en `ciudad` (`id: 5`):**
   * **Problema:** El registro tiene `ciudad: 'medellín'` con inicial en minúscula, mientras que los demás registros de la misma ciudad aparecen como `'Medellín'` (`id: 1`, `4` y `11`). Si se agrupa o filtra por texto exacto, Medellín queda dividida en dos categorías distintas.
   * **Decisión:** Normalizar el texto aplicando formato de título (`Title Case`, por ejemplo `ciudad.trim().toLowerCase()` y capitalizando la primera letra) antes de agrupar o generar métricas por ciudad, unificando `'medellín'` bajo `'Medellín'`.

2. **Venta con `cantidad` en cero (`id: 8`):**
   * **Problema:** El registro del cliente `'C06'` (`Origen Huila 500 g` en `'Cali'`) presenta `cantidad: 0` con `precio: 42000`, lo que genera un ingreso de `$0` y puede distorsionar conteos de transacciones efectivas o promedios de ticket si no se distingue de una venta real.
   * **Decisión:** Excluir el registro de los cálculos de ventas efectivas y ticket promedio (filtrando `cantidad > 0`), pero conservarlo en el arreglo original marcado o separado en una auditoría de pedidos anulados o sin unidades facturadas.

3. **Clientes recurrentes con múltiples compras en distintas fechas y productos (`C01`, `C02`, `C03`):**
   * **Problema:** Existen 12 filas pero solo 8 clientes únicos (`C01` a `C08`), ya que `C01` aparece 3 veces (`id: 1`, `4`, `11`), `C02` aparece 2 veces (`id: 2`, `7`) y `C03` aparece 2 veces (`id: 3`, `9`). Confundir el total de registros (`ventas.length`) con el total de clientes únicos sobreestimaría la base de compradores.
   * **Decisión:** Diferenciar explícitamente en el análisis entre **número de transacciones** (conteo de registros válidos) y **clientes únicos** (agrupando por la propiedad `cliente` mediante un `Set` o diccionario para calcular el gasto acumulado por comprador).

## Plan de pseudocódigo — Indicadores Café Origen

### Notas previas (casos borde)

- Registro `id: 8` tiene `cantidad: 0` → lo excluyo de ventas efectivas, unidades y ticket.
- `C01`, `C02`, `C03` tienen varias compras → el ticket promedio es por COMPRA, no por cliente único.
- `id: 5` tiene `'medellín'` en minúscula → no afecta estos 4 indicadores, pero lo dejo anotado para cuando agrupe por ciudad.

---

#### 1. Total vendido (ingresos)

inicio totalVendido = 0

para cada venta en ventas:
si venta.cantidad > 0: // excluyo id:8
ingreso = venta.cantidad * venta.precio
totalVendido = totalVendido + ingreso // acumulador
fin si
fin para

mostrar totalVendido


- Recorro: todo `ventas`.
- Condición: `cantidad > 0`.
- Acumulo: `cantidad * precio`.
- Inicio en: `0`.

---

## 2. Unidades vendidas

inicio totalUnidades = 0

para cada venta en ventas:
si venta.cantidad > 0:
totalUnidades = totalUnidades + venta.cantidad // acumulador
fin si
fin para

mostrar totalUnidades


- Recorro: todo `ventas`.
- Condición: `cantidad > 0`.
- Acumulo: `venta.cantidad`.
- Inicio en: `0`.

---

## 3. Venta más grande (mayor ingreso en una sola transacción)

inicio mayorIngreso = 0
inicio ventaMayor = null

para cada venta en ventas:
si venta.cantidad > 0:
ingreso = venta.cantidad * venta.precio
si ingreso > mayorIngreso: // patrón máximo
mayorIngreso = ingreso
ventaMayor = venta
fin si
fin si
fin para

mostrar ventaMayor y mayorIngreso


- Recorro: todo `ventas`.
- Condición: `cantidad > 0` y `ingreso > mayorIngreso`.
- Actualizo: guardo `ingreso` y la venta completa cuando encuentro un valor mayor.
- Inicio en: `mayorIngreso = 0`, `ventaMayor = null`.

---

## 4. Ticket promedio (gasto promedio por compra)

inicio sumaTickets = 0
inicio comprasValidas = 0 // contador

para cada venta en ventas:
si venta.cantidad > 0: // excluyo id:8
ingreso = venta.cantidad * venta.precio
sumaTickets = sumaTickets + ingreso // acumulador
comprasValidas = comprasValidas + 1 // contador
fin si
fin para

si comprasValidas > 0:
ticketPromedio = sumaTickets / comprasValidas
sino:
ticketPromedio = 0 // evito división por cero
fin si

mostrar ticketPromedio


- Recorro: todo `ventas`.
- Condición: `cantidad > 0` (excluyo id:8 del numerador y del denominador).
- Acumulo: `sumaTickets` (ingresos) y `comprasValidas` (conteo de compras efectivas).
- Inicio en: `sumaTickets = 0`, `comprasValidas = 0`.
- Protección: si `comprasValidas` fuera 0, devuelvo `0`.

---

## Resumen de patrones

| Indicador | Patrón | Condición borde |
| :--- | :--- | :--- |
| Total vendido | Acumulador | `cantidad > 0` (id:8) |
| Unidades vendidas | Acumulador | `cantidad > 0` (id:8) |
| Venta más grande | Máximo | `cantidad > 0` (id:8) |
| Ticket promedio | Acumulador + Contador | `cantidad > 0` (id:8) + guarda división por cero |


# Bitácora — Verificación manual de resultados

## Datos de entrada

Se usó el arreglo completo de `ventas.js` (12 registros, `id: 1` a `id: 12`).
Recordatorio: el registro `id: 8` tiene `cantidad: 0` y se excluye de todos los cálculos de ventas efectivas.

---

## Tabla de traza — arreglo completo

| id | cantidad | precio | valorVenta (cant × precio) | Σ totalVendido | Σ unidadesVendidas | ¿nuevo máximo? | ventaMayor actual |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | 2 | 42000 | 84000 | 84000 | 2 | sí (84000) | id:1 |
| 2 | 1 | 26000 | 26000 | 110000 | 3 | no | id:1 |
| 3 | 1 | 95000 | 95000 | 205000 | 4 | sí (95000) | id:3 |
| 4 | 1 | 42000 | 42000 | 247000 | 5 | no | id:3 |
| 5 | 3 | 45000 | 135000 | 382000 | 8 | sí (135000) | id:5 |
| 6 | 2 | 26000 | 52000 | 434000 | 10 | no | id:5 |
| 7 | 1 | 120000 | 120000 | 554000 | 11 | no | id:5 |
| 8 | 0 | 42000 | — (excluida) | 554000 | 11 | — | id:5 |
| 9 | 2 | 45000 | 90000 | 644000 | 13 | no | id:5 |
| 10 | 4 | 42000 | 168000 | 812000 | 17 | sí (168000) | id:10 |
| 11 | 1 | 95000 | 95000 | 907000 | 18 | no | id:10 |
| 12 | 3 | 26000 | 78000 | 985000 | 21 | no | id:10 |

**Resultados finales (arreglo completo):**

- `totalVendido` = **985.000**
- `unidadesVendidas` = **21**
- `ventaMayor` = **id: 10** (4 × 42000 = 168.000), cliente `C07`, `Origen Huila 500 g`, Pereira
- `ticketPromedio` = 985.000 / 11 = **89.545,45** (11 ventas válidas, id:8 excluida)
- `ventasPorCiudad('Medellín')` = 84.000 + 42.000 + 135.000 + 95.000 = **356.000**
  - Incluye `id: 5` con `'medellín'` en minúscula, unificado por normalización `trim + toLowerCase`.
- `ventasPorCiudad('Bogotá')` = 26.000 + 52.000 + 120.000 + 78.000 = **276.000**

---

## Verificación con arreglo de un solo elemento

Entrada: `[ventas[0]]` → `{ id: 1, cliente: 'C01', ciudad: 'Medellín', cantidad: 2, precio: 42000 }`

| Indicador | Cálculo a mano | Resultado esperado |
| :--- | :--- | :--- |
| `totalVendido` | 2 × 42000 | **84.000** |
| `unidadesVendidas` | 2 | **2** |
| `ventaMayor` | único registro con cantidad > 0 | **id: 1** |
| `ticketPromedio` | 84000 / 1 | **84.000** |
| `ventasPorCiudad('Medellín')` | 2 × 42000 | **84.000** |
| `ventasPorCiudad('Bogotá')` | no hay ventas en Bogotá | **0** |

---

## Verificación con arreglo vacío

Entrada: `[]`

| Indicador | Resultado esperado | Motivo |
| :--- | :--- | :--- |
| `totalVendido([])` | **0** | Suma vacía = 0 |
| `unidadesVendidas([])` | **0** | Suma vacía = 0 |
| `ventaMayor([])` | **null** | No existe registro; no se inventa uno |
| `ticketPromedio([])` | **0** | Evita división por cero (0/0) |
| `ventasPorCiudad([], 'Medellín')` | **0** | No hay ventas que sumar |

---

## Contraste programa vs. cálculo manual

| Indicador | Calculado a mano | Resultado del programa | ¿Coincide? |
| :--- | :--- | :--- | :--- |
| `totalVendido(ventas)` | 985.000 | 985.000 | ✅ |
| `unidadesVendidas(ventas)` | 21 | 21 | ✅ |
| `ventaMayor(ventas)` | id: 10 (168.000) | id: 10 (168.000) | ✅ |
| `ticketPromedio(ventas)` | 89.545,45 | 89.545,45 | ✅ |
| `ventasPorCiudad(ventas, 'Medellín')` | 356.000 | 356.000 | ✅ |

> Conclusión: los cinco indicadores coinciden entre la traza manual y la ejecución del programa. El caso borde `id: 8` (cantidad 0) quedó excluido correctamente y la ciudad `'medellín'` (id: 5) se unificó bajo `'Medellín'`.

## 5. Total vendido por ciudad (`ventasPorCiudad`)

inicio ventasPorCiudad(ventas, ciudad):
objetivo = ciudad.trim().toLowerCase() // normalizo el texto buscado
totalCiudad = 0

para cada venta en ventas:
ciudadVenta = venta.ciudad.trim().toLowerCase() // normalizo el texto del registro
si ciudadVenta === objetivo Y venta.cantidad > 0:
totalCiudad = totalCiudad + valorVenta(venta) // acumulador
fin si
fin para

devolver totalCiudad
fin


- **Recorro:** todo `ventas`.
- **Condición:** la ciudad normalizada coincide con el objetivo **y** `cantidad > 0` (excluyo id:8).
- **Acumulo:** `valorVenta(venta)` = `cantidad × precio`.
- **Inicio en:** `0`.
- **Caso borde:** con arreglo vacío o ciudad sin ventas devuelvo `0`.
- **Normalización:** `trim()` + `toLowerCase()` unifica `'medellín'`, `'medellín '` y `'Medellín'` bajo el mismo objetivo.

### Traza manual — `ventasPorCiudad(ventas, 'Medellín')`

| id | ciudad original | ciudad normalizada | ¿coincide? | cantidad | valorVenta | Σ totalCiudad |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Medellín | medellín | sí | 2 | 84000 | 84000 |
| 2 | Bogotá | bogotá | no | 1 | — | 84000 |
| 3 | Cali | cali | no | 1 | — | 84000 |
| 4 | Medellín | medellín | sí | 1 | 42000 | 126000 |
| 5 | medellín | medellín | **sí** | 3 | 135000 | **261000** |
| 6 | Bogotá | bogotá | no | 2 | — | 261000 |
| 7 | Bogotá | bogotá | no | 1 | — | 261000 |
| 8 | Cali | cali | no | 0 | — | 261000 |
| 9 | Cali | cali | no | 2 | — | 261000 |
| 10 | Pereira | pereira | no | 4 | — | 261000 |
| 11 | Medellín | medellín | sí | 1 | 95000 | 356000 |
| 12 | Bogotá | bogotá | no | 3 | — | 356000 |

**Resultado esperado:** `ventasPorCiudad(ventas, 'Medellín')` = **356.000**, incluyendo el `id: 5` escrito como `'medellín'`.

