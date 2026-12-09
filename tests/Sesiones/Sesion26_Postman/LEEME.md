# Sesion 26 - Autorizacion y roles (Toolshop)

Colección de Postman (JSON v2.1) para la **Sesión 26**, sobre la API real de Practice Software Testing (Toolshop):
`https://api.practicesoftwaretesting.com`. Documentación: https://api.practicesoftwaretesting.com/api/documentation

## Qué contiene este ZIP

| Archivo | Para qué sirve |
| --- | --- |
| `Sesion26_Autorizacion_Roles.postman_collection.json` | Colección con 28 peticiones y sus pruebas `pm.test()` |
| `Toolshop_API.postman_environment.json` | Environment **compartido por las sesiones 25, 26 y 27** |
| `scripts/` | Copia de cada script de pruebas (After response), uno por petición |
| `LEEME.md` | Este archivo |

## Estado de verificación (léelo)

Los archivos fueron generados y validados (JSON válido, sintaxis de cada script y una simulación local de los scripts con respuestas de ejemplo para comprobar el encadenado de variables). **No fueron ejecutados contra la API real**: los resultados PASS/FAIL los obtienes tú al correrlos. Si un resultado no coincide con lo esperado, anótalo: puede ser un hallazgo (esperado ≠ observado), no un error de la colección.

## 1. Eliminar las colecciones antiguas

1. En la barra lateral de Postman abre **Collections**.
2. Pasa el cursor sobre la colección antigua, pulsa **⋯** y elige **Delete**. Confirma.
3. Repite con los environments viejos si quieres: **Environments**, **⋯**, **Delete**.

## 2. Importar

1. Pulsa **Import** (arriba a la izquierda).
2. Arrastra `Sesion26_Autorizacion_Roles.postman_collection.json` y `Toolshop_API.postman_environment.json` (o usa **Files**) y pulsa **Import**.
3. Si ya importaste el environment `Toolshop API - Sesiones 25-27` desde otra sesión, no hace falta importarlo de nuevo: es el mismo.

## 3. Seleccionar el Environment

Arriba a la derecha abre el selector que dice **No Environment** y elige **Toolshop API - Sesiones 25-27**. Sin environment activo, las variables salen vacías y todo da 401.

## 4. Ejecutar

**Todo de una vez (recomendado):**
1. Clic derecho sobre la colección, **Run collection** (o selecciónala y pulsa **Run**).
2. Verifica que el environment elegido sea el correcto y pulsa **Run**.
3. Revisa los **Test Results**: verde = PASS, rojo = FAIL.

**Una por una:** abre cada petición en orden (carpetas numeradas), pulsa **Send** y mira la pestaña **Test Results**. El login va primero: guarda el token solo.

### Matriz esperada (según el contrato)

| Recurso | Sin token | Usuario común | Admin |
| --- | --- | --- | --- |
| GET /brands | 200 | 200 | 200 |
| GET /users/me | 401 | 200 | 200 |
| GET /users | 401 | 403 | 200 |
| GET /reports/total-sales-per-country | 401 | 403 | 200 |
| DELETE /brands/id-inexistente-000 | 401 | 403 | 404 |
| GET /invoices | 401 | 200 | 200 |

El DELETE usa un id que no existe, así que no borra nada aunque la autorización fallara. GET /brands con 200 sin token **no** es un defecto: es un catálogo público.


## 5. Resultado esperado por petición

| # | Petición | Método y ruta | Código esperado |
| --- | --- | --- | --- |
| 1 | POST users login – usuario común – 200 | `POST {{baseUrl}}/users/login` | **200** |
| 2 | POST users login – admin – 200 | `POST {{baseUrl}}/users/login` | **200** |
| 3 | GET brands – sin token – 200 | `GET {{baseUrl}}/brands` | **200** |
| 4 | GET users me – sin token – 401 | `GET {{baseUrl}}/users/me` | **401** |
| 5 | GET users – sin token – 401 | `GET {{baseUrl}}/users` | **401** |
| 6 | GET reports total-sales-per-country – sin token – 401 | `GET {{baseUrl}}/reports/total-sales-per-country` | **401** |
| 7 | DELETE brands id-inexistente-000 – sin token – 401 | `DELETE {{baseUrl}}/brands/id-inexistente-000` | **401** |
| 8 | GET invoices – sin token – 401 | `GET {{baseUrl}}/invoices` | **401** |
| 9 | GET brands – usuario común – 200 | `GET {{baseUrl}}/brands` | **200** |
| 10 | GET users me – usuario común – 200 | `GET {{baseUrl}}/users/me` | **200** |
| 11 | GET users – usuario común – 403 | `GET {{baseUrl}}/users` | **403** |
| 12 | GET reports total-sales-per-country – usuario común – 403 | `GET {{baseUrl}}/reports/total-sales-per-country` | **403** |
| 13 | DELETE brands id-inexistente-000 – usuario común – 403 | `DELETE {{baseUrl}}/brands/id-inexistente-000` | **403** |
| 14 | GET invoices – usuario común – 200 | `GET {{baseUrl}}/invoices` | **200** |
| 15 | GET brands – admin – 200 | `GET {{baseUrl}}/brands` | **200** |
| 16 | GET users me – admin – 200 | `GET {{baseUrl}}/users/me` | **200** |
| 17 | GET users – admin – 200 | `GET {{baseUrl}}/users` | **200** |
| 18 | GET reports total-sales-per-country – admin – 200 | `GET {{baseUrl}}/reports/total-sales-per-country` | **200** |
| 19 | DELETE brands id-inexistente-000 – admin – 404 | `DELETE {{baseUrl}}/brands/id-inexistente-000` | **404** |
| 20 | GET invoices – admin – 200 | `GET {{baseUrl}}/invoices` | **200** |
| 21 | GET users idAdmin – admin – 200 | `GET {{baseUrl}}/users/{{idAdmin}}` | **200** |
| 22 | GET users idAdmin – usuario común – 403 o 404 | `GET {{baseUrl}}/users/{{idAdmin}}` | **403 o 404** |
| 23 | GET users idAdmin – sin token – 401 | `GET {{baseUrl}}/users/{{idAdmin}}` | **401** |
| 24 | GET users me – token abc – 401 | `GET {{baseUrl}}/users/me` | **401** |
| 25 | GET users me – token alterado – 401 | `GET {{baseUrl}}/users/me` | **401** |
| 26 | GET users me – sin palabra Bearer – 401 | `GET {{baseUrl}}/users/me` | **401** |
| 27 | GET users me – esquema Basic – 401 | `GET {{baseUrl}}/users/me` | **401** |
| 28 | GET users me – cabecera Authorisation mal escrita – 401 | `GET {{baseUrl}}/users/me` | **401** |

**Deben dar 200:** accesos autorizados de cada identidad. **Deben dar 401:** sin token o con token manipulado. **Deben dar 403:** el usuario común pidiendo `GET /users`, `GET /reports/...` o `DELETE /brands/...`. **403 o 404:** el usuario común pidiendo `GET /users/{idAdmin}` (nunca 200 con datos ajenos). Si el usuario común recibe 401 en lugar de 403, es un hallazgo: anótalo como esperado ≠ observado.

Nota: las credenciales del admin (`admin@practicesoftwaretesting.com`) no pude verificarlas contra la API. Si el login de admin falla, corrige `emailAdmin` y `passwordAdmin` en el environment.

## Variables que usa esta colección

| Variable | Contenido |
| --- | --- |
| `baseUrl` | URL base de la API (compartida por las 3 sesiones) |
| `email` | Usuario comun (cuenta demo publica) |
| `password` | Contrasena del usuario comun (cuenta demo publica) |
| `emailAdmin` | Usuario administrador (cuenta demo publica) |
| `passwordAdmin` | Contrasena del administrador (cuenta demo publica) |
| `tokenUser` | Sesion 26: token del usuario comun |
| `tokenAdmin` | Sesion 26: token del administrador |
| `idUser` | Id del usuario comun (se guarda desde GET /users/me) |
| `idAdmin` | Id del administrador (se guarda desde GET /users/me) |

## Si algo sale distinto

- **Todo da 401:** el token vence a los 5 minutos o no hay environment activo. Elige el environment y vuelve a ejecutar desde el login.
- **Un login da 401 o 403:** revisa `email`, `password`, `emailAdmin` y `passwordAdmin` en el environment.
- **Un test falla con un código inesperado:** copia el código observado. Si el contrato de la API lo permite, es un hallazgo; si no, ajusta el número en el script de esa petición.

## Seguridad

Los tokens se guardan en variables de tipo *secret* y los scripts nunca los imprimen. Las credenciales incluidas son las cuentas demo públicas de Toolshop: borra los valores de `password` y `passwordAdmin` antes de compartir o entregar el environment.
