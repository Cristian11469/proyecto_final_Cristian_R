# Sesión 29 - Versionado, repositorio y reporte de la suite de API (Toolshop)

Colección de Postman (JSON v2.1) para la **Sesión 29**, entrelazada con las sesiones 25, 26, 27 y 28 sobre Toolshop (`https://api.practicesoftwaretesting.com`, contrato v5.0.0).

## Qué contiene este ZIP

| Archivo / Carpeta | Para qué sirve |
| --- | --- |
| `Sesion29_Versionado_Repositorio_Reporte.postman_collection.json` | Colección con 8 peticiones instrumentadas con `prueba()` para auto-reporte |
| `Toolshop_API.postman_environment.json` | Environment compartido (Sesiones 25-29) con `apiVersion` y `reporteS29` |
| `proyecto/api/postman/` | **Carpeta lista para subir a Git** (`Suite-API-Toolshop.postman_collection.json` y `Toolshop.postman_environment.json` con secretos vacíos) |
| `proyecto/api/reportes/reporte-S29.md` | Plantilla oficial del reporte de ejecución para tu repositorio |
| `scripts/` | Copia de cada script `Pre-request` / `Post-response` |
| `LEEME.md` | Esta guía de uso |

## Pasos para ejecutar y generar tu reporte

1. **Importar en Postman:** Importa `Sesion29_Versionado_Repositorio_Reporte.postman_collection.json` y `Toolshop_API.postman_environment.json` (si ya lo actualizaste en la S28, es exactamente el mismo).
2. **Seleccionar Environment:** Elige **Toolshop API - Sesiones 25-29**.
3. **Ejecutar Runner (Carpeta 01 a 03):**
   - Haz clic en **Run collection** y ejecuta todas las peticiones.
   - El login (`01 POST users login`) limpia `reporteS29` automáticamente antes de empezar.
   - Todas las pruebas pasarán en verde **excepto 1** (`08 GET products id inexistente (falla a propósito)`), que falla intencionalmente (espera 200 y recibe 404) para registrar un `FALLÓ` real en tu reporte.
   - Toma la captura de pantalla del Runner (en vista *List*, sin expandir el login) y guárdala como `proyecto/api/reportes/runner-S29.png`.
4. **Extraer el reporte en texto:**
   - Abre la petición `07 GET brands – mostrar el reporte (Visualization)` y pulsa **Send**.
   - Abre la pestaña **Visualization** en la respuesta, copia el bloque generado y pégalo dentro de `proyecto/api/reportes/reporte-S29.md`.
5. **Subir a tu repositorio Git:**
   - Crea tu rama con: `git switch -c feature/api-postman`
   - Copia la carpeta `api/` (dentro de `proyecto/`) a la raíz de tu repositorio. Verifica que `Toolshop.postman_environment.json` tenga `"value": ""` en contraseñas y tokens (ya viene limpio en `proyecto/api/postman/`).
