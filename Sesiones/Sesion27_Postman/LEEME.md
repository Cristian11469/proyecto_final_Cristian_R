# Sesion 27 - Expiracion, renovacion y encadenado (Toolshop)

Colección de Postman (JSON v2.1) para la **Sesión 27**, sobre la API real de Practice Software Testing (Toolshop):
`https://api.practicesoftwaretesting.com`. Documentación: https://api.practicesoftwaretesting.com/api/documentation

## Qué contiene este ZIP

| Archivo | Para qué sirve |
| --- | --- |
| `Sesion27_Expiracion_Renovacion_Encadenado.postman_collection.json` | Colección con 18 peticiones y sus pruebas `pm.test()` |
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
2. Arrastra `Sesion27_Expiracion_Renovacion_Encadenado.postman_collection.json` y `Toolshop_API.postman_environment.json` (o usa **Files**) y pulsa **Import**.
3. Si ya importaste el environment `Toolshop API - Sesiones 25-27` desde otra sesión, no hace falta importarlo de nuevo: es el mismo.

## 3. Seleccionar el Environment

Arriba a la derecha abre el selector que dice **No Environment** y elige **Toolshop API - Sesiones 25-27**. Sin environment activo, las variables salen vacías y todo da 401.

## 4. Ejecutar

**Todo de una vez (recomendado):**
1. Clic derecho sobre la colección, **Run collection** (o selecciónala y pulsa **Run**).
2. Verifica que el environment elegido sea el correcto y pulsa **Run**.
3. Revisa los **Test Results**: verde = PASS, rojo = FAIL.

**Una por una:** abre cada petición en orden (carpetas numeradas), pulsa **Send** y mira la pestaña **Test Results**. El login va primero: guarda el token solo.

### Flujo (se ejecuta en este orden)

1. Login: guarda `token` y `tokenExpira` (vida del token: 5 minutos, `expires_in` = 300).
2. Perfil con el token inicial: 200.
3. `GET /users/refresh`: guarda `tokenAnterior`, `tokenNuevo` y actualiza `token`.
4. Perfil con el token nuevo: 200. Perfil con el token anterior: 401.
5. `GET /users/logout` con el token nuevo: 200. Después, perfil y un segundo logout con ese token: 401.
6. Encadenado: `GET /products` guarda `productoId` y `GET /products/{{productoId}}` lo usa (igual con marcas).
7. Nueva sesión: login, perfil y logout, para dejar todo cerrado.


## 5. Resultado esperado por petición

| # | Petición | Método y ruta | Código esperado |
| --- | --- | --- | --- |
| 1 | POST users login – usuario común – 200 | `POST {{baseUrl}}/users/login` | **200** |
| 2 | GET users me – token inicial – 200 | `GET {{baseUrl}}/users/me` | **200** |
| 3 | GET users refresh – token inicial – 200 | `GET {{baseUrl}}/users/refresh` | **200** |
| 4 | GET users me – token nuevo – 200 | `GET {{baseUrl}}/users/me` | **200** |
| 5 | GET users me – token anterior – 401 | `GET {{baseUrl}}/users/me` | **401** |
| 6 | GET users logout – token nuevo – 200 | `GET {{baseUrl}}/users/logout` | **200** |
| 7 | GET users me – token nuevo tras logout – 401 | `GET {{baseUrl}}/users/me` | **401** |
| 8 | GET users logout – token ya cerrado – 401 | `GET {{baseUrl}}/users/logout` | **401** |
| 9 | GET users me – sin token – 401 | `GET {{baseUrl}}/users/me` | **401** |
| 10 | GET users me – token inválido (abc) – 401 | `GET {{baseUrl}}/users/me` | **401** |
| 11 | GET users me – token con exp pasado y firma inválida – 401 | `GET {{baseUrl}}/users/me` | **401** |
| 12 | GET products – lista y guarda productoId – 200 | `GET {{baseUrl}}/products` | **200** |
| 13 | GET products por id – productoId encadenado – 200 | `GET {{baseUrl}}/products/{{productoId}}` | **200** |
| 14 | GET brands – lista y guarda brandId – 200 | `GET {{baseUrl}}/brands` | **200** |
| 15 | GET brands por id – brandId encadenado – 200 | `GET {{baseUrl}}/brands/{{brandId}}` | **200** |
| 16 | POST users login – nueva sesión – 200 | `POST {{baseUrl}}/users/login` | **200** |
| 17 | GET users me – nueva sesión – 200 | `GET {{baseUrl}}/users/me` | **200** |
| 18 | GET users logout – cierre de la nueva sesión – 200 | `GET {{baseUrl}}/users/logout` | **200** |

**Deben dar 200:** login, perfil con token vigente, refresh, logout y las consultas encadenadas. **Deben dar 401:** token anterior tras renovar, perfil y segundo logout después del cierre de sesión, y los tokens ausentes o inválidos.

Si el 'token anterior' o el 'token tras logout' devuelven 200, la API no invalida el token en ese caso: es un hallazgo, no un error de la colección.

## Variables que usa esta colección

| Variable | Contenido |
| --- | --- |
| `baseUrl` | URL base de la API (compartida por las 3 sesiones) |
| `email` | Usuario comun (cuenta demo publica) |
| `password` | Contrasena del usuario comun (cuenta demo publica) |
| `token` | Sesion 27: token vigente de la sesion |
| `tokenNuevo` | Sesion 27: token entregado por /users/refresh |
| `tokenAnterior` | Sesion 27: token previo a la renovacion |
| `tokenExpira` | Sesion 27: instante (ms) en que vence el token |
| `productoId` | Id de un producto (se guarda desde GET /products) |
| `brandId` | Id de una marca (se guarda desde GET /brands) |

## Si algo sale distinto

- **Todo da 401:** el token vence a los 5 minutos o no hay environment activo. Elige el environment y vuelve a ejecutar desde el login.
- **Un login da 401 o 403:** revisa `email`, `password`, `emailAdmin` y `passwordAdmin` en el environment.
- **Un test falla con un código inesperado:** copia el código observado. Si el contrato de la API lo permite, es un hallazgo; si no, ajusta el número en el script de esa petición.

## Seguridad

Los tokens se guardan en variables de tipo *secret* y los scripts nunca los imprimen. Las credenciales incluidas son las cuentas demo públicas de Toolshop: borra los valores de `password` y `passwordAdmin` antes de compartir o entregar el environment.
