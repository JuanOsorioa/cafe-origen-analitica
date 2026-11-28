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
