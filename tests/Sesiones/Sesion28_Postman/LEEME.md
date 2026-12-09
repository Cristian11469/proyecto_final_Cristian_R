# Sesión 28 - Validación de esquemas y mocking básico (Toolshop)

Colección de Postman (JSON v2.1) para la **Sesión 28**, totalmente entrelazada con las sesiones 25, 26 y 27 sobre la API real de Practice Software Testing (Toolshop):
`https://api.practicesoftwaretesting.com` (Contrato OpenAPI v5.0.0).

## Qué contiene este ZIP

| Archivo | Para qué sirve |
| --- | --- |
| `Sesion28_Esquemas_y_Mocking.postman_collection.json` | Colección con 9 peticiones (Login + Encadenado + Esquemas + Mock) |
| `Toolshop_API.postman_environment.json` | Environment **compartido y actualizado (Sesiones 25-29)** con `mockUrl` |
| `Mock_Toolshop_S28_rutas.js` | Rutas listas para pegar en el Mock Server local de Postman (`localhost:4500`) |
| `scripts/` | Copia de cada script `Post-response`, uno por petición |
| `LEEME.md` | Esta guía de uso |

## Cómo entrelaza con las Sesiones 25, 26 y 27

- Mantiene el mismo ID de entorno (`Toolshop API - Sesiones 25-29`) y las mismas variables de sesión (`baseUrl`, `email`, `password`, `token`, `accessToken`, `tokenUser`, `productoId`, `brandId`).
- Al importar `Toolshop_API.postman_environment.json`, Postman actualiza tu entorno actual agregando `mockUrl = http://localhost:4500`, `apiVersion = 5.0.0` y `reporteS29` sin borrar tus variables anteriores.

## Pasos de ejecución

1. **Importar:** En Postman pulsa **Import** y carga `Sesion28_Esquemas_y_Mocking.postman_collection.json` y `Toolshop_API.postman_environment.json` (elige *Replace* si te pregunta por el environment para actualizarlo).
2. **Seleccionar Environment:** Arriba a la derecha selecciona **Toolshop API - Sesiones 25-29**.
3. **Configurar el Mock Server local (Carpeta 03):**
   - En la barra lateral izquierda abre **MOCKS** → **+** → **Mock Server**.
   - Nómbralo `Mock Toolshop S28`.
   - Pega el contenido de `Mock_Toolshop_S28_rutas.js` debajo de `// @endpoint POST /cart/items` y pulsa **Start** (verás el rayo activo en `http://localhost:4500`).
4. **Ejecutar:** Haz clic en **Run collection** sobre `Sesion 28 - Validacion de esquemas y mocking basico (Toolshop)`. Todas las pruebas deben salir en verde (incluidas las pruebas `to.throw()` que validan que el esquema atrapa los errores del mock).
