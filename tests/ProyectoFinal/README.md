# Toolshop API – Proyecto Final

Proyecto final de API Testing con Postman sobre la API de Toolshop (Practice Software Testing), contrato 5.0.0.

- API: https://api.practicesoftwaretesting.com
- Swagger: https://api.practicesoftwaretesting.com/api/documentation

## Archivos

- `postman/`: la colección y el environment.
- `mocks/Mock_Toolshop_ProyectoFinal_rutas.js`: código del Mock Server local.
- `reportes/`: reporte de la ejecución y captura del Runner.

## Carpetas de la colección

1. **01 Flujos por API**: una carpeta por cada API del contrato (Brand, Category, Product, Cart, Favorite, Invoice, Report y User) con todos sus requests.
2. **02 Roles**: matriz de acceso de la sesión 26 (sin token, usuario común y admin).
3. **03 Flujo encadenado**: login, perfil, producto, carrito (crear, agregar, cambiar cantidad, retirar y borrar) y logout. Cada request guarda lo que necesita el siguiente.
4. **04 Esquema**: 10 endpoints reales validados con JSON Schema y 10 mocks con un error a propósito que el esquema debe detectar.
5. **05 Reporte**: muestra el resultado en la pestaña Visualization, como en la sesión 29.

## Cómo ejecutarla

1. Importar en Postman los dos archivos de `postman/` y seleccionar el environment **Toolshop - Proyecto Final**. Ya trae las cuentas demo de Toolshop.
2. Encender el Mock Server: **Mocks → + → Mock Server**, borrar el código que trae, pegar todo `mocks/Mock_Toolshop_ProyectoFinal_rutas.js` y pulsar **Start** (`http://localhost:4500`).
3. **Run collection** con 1 iteración.
4. Abrir **05 Reporte → Ver reporte final – Visualization** para ver el resumen.

## Resultado

240 pruebas: 238 pasaron y 2 fallaron. Las 2 que fallan son errores de la API:

- `GET /invoices/{número}/download-pdf-status` con una factura que no existe responde 400 en vez de 404.
- `DELETE /users/{id}` con un usuario que no existe responde 500 en vez de 404.

El detalle está en `reportes/reporte-final.md`.
