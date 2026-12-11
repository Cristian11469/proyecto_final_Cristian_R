# Sesion 25 - Autenticacion JWT (Toolshop)

Colección de Postman (JSON v2.1) para la **Sesión 25**, sobre la API real de Practice Software Testing (Toolshop):
`https://api.practicesoftwaretesting.com`. Documentación: https://api.practicesoftwaretesting.com/api/documentation

## Qué contiene este ZIP

| Archivo | Para qué sirve |
| --- | --- |
| `Sesion25_Autenticacion_JWT.postman_collection.json` | Colección con 13 peticiones y sus pruebas `pm.test()` |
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
2. Arrastra `Sesion25_Autenticacion_JWT.postman_collection.json` y `Toolshop_API.postman_environment.json` (o usa **Files**) y pulsa **Import**.
3. Si ya importaste el environment `Toolshop API - Sesiones 25-27` desde otra sesión, no hace falta importarlo de nuevo: es el mismo.

## 3. Seleccionar el Environment

Arriba a la derecha abre el selector que dice **No Environment** y elige **Toolshop API - Sesiones 25-27**. Sin environment activo, las variables salen vacías y todo da 401.

## 4. Ejecutar

**Todo de una vez (recomendado):**
1. Clic derecho sobre la colección, **Run collection** (o selecciónala y pulsa **Run**).
2. Verifica que el environment elegido sea el correcto y pulsa **Run**.
3. Revisa los **Test Results**: verde = PASS, rojo = FAIL.

**Una por una:** abre cada petición en orden (carpetas numeradas), pulsa **Send** y mira la pestaña **Test Results**. El login va primero: guarda el token solo.

### Qué hace cada carpeta

- **01 Autenticación:** login (guarda `accessToken`), perfil, facturas propias.
- **02 Catálogo:** productos y marcas (guarda `productoId` y `brandId`, que usan las sesiones 26 y 27) y filtros encadenados.
- **03 Negativos:** sin token, token abc, token alterado, sin la palabra Bearer, contraseña incorrecta y `/invoices` sin token. Todos 401.


## 5. Resultado esperado por petición

| # | Petición | Método y ruta | Código esperado |
| --- | --- | --- | --- |
| 1 | POST users login – usuario común – 200 | `POST {{baseUrl}}/users/login` | **200** |
| 2 | GET users me – con token – 200 | `GET {{baseUrl}}/users/me` | **200** |
| 3 | GET invoices – con token – 200 | `GET {{baseUrl}}/invoices` | **200** |
| 4 | GET products – con token – 200 | `GET {{baseUrl}}/products` | **200** |
| 5 | GET brands – con token – 200 | `GET {{baseUrl}}/brands` | **200** |
| 6 | GET products por marca – 200 | `GET {{baseUrl}}/products?by_brand={{brandId}}` | **200** |
| 7 | GET products por id – 200 | `GET {{baseUrl}}/products/{{productoId}}` | **200** |
| 8 | GET users me – sin token – 401 | `GET {{baseUrl}}/users/me` | **401** |
| 9 | GET users me – token inválido (abc) – 401 | `GET {{baseUrl}}/users/me` | **401** |
| 10 | GET users me – token alterado – 401 | `GET {{baseUrl}}/users/me` | **401** |
| 11 | GET users me – sin palabra Bearer – 401 | `GET {{baseUrl}}/users/me` | **401** |
| 12 | POST users login – contraseña incorrecta – 401 | `POST {{baseUrl}}/users/login` | **401** |
| 13 | GET invoices – sin token – 401 | `GET {{baseUrl}}/invoices` | **401** |

**Deben dar 200:** las peticiones de las carpetas 01 y 02. **Deben dar 401:** todas las de la carpeta 03 (la petición `POST users login – contraseña incorrecta` también 401).

## Variables que usa esta colección

| Variable | Contenido |
| --- | --- |
| `baseUrl` | URL base de la API (compartida por las 3 sesiones) |
| `email` | Usuario comun (cuenta demo publica) |
| `password` | Contrasena del usuario comun (cuenta demo publica) |
| `accessToken` | Sesion 25: token del login |
| `productoId` | Id de un producto (se guarda desde GET /products) |
| `brandId` | Id de una marca (se guarda desde GET /brands) |
| `idUser` | Id del usuario comun (se guarda desde GET /users/me) |

## Si algo sale distinto

- **Todo da 401:** el token vence a los 5 minutos o no hay environment activo. Elige el environment y vuelve a ejecutar desde el login.
- **Un login da 401 o 403:** revisa `email`, `password`, `emailAdmin` y `passwordAdmin` en el environment.
- **Un test falla con un código inesperado:** copia el código observado. Si el contrato de la API lo permite, es un hallazgo; si no, ajusta el número en el script de esa petición.

## Seguridad

Los tokens se guardan en variables de tipo *secret* y los scripts nunca los imprimen. Las credenciales incluidas son las cuentas demo públicas de Toolshop: borra los valores de `password` y `passwordAdmin` antes de compartir o entregar el environment.
