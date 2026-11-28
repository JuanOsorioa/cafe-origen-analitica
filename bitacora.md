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
