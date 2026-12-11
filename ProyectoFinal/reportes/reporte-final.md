# Reporte de ejecución – Proyecto Final Toolshop

Fecha: 2026-12-09
API: Toolshop · versión del contrato: 5.0.0
Ejecución: colección completa, 1 iteración, 140 requests
Resultado en el Runner: 240 pruebas, 238 pasaron, 2 fallaron, 0 errores
En la libreta del reporte salen 239, porque la prueba del request "Ver reporte final" no se anota.

Captura del Runner: `reportes/runner-final.png`

## Pruebas que fallaron (hallazgos)

| Request | Esperado | Obtenido | Comentario |
| --- | --- | --- | --- |
| GET invoices número download-pdf-status – inexistente | 404 | 400 `{"status":"NOT_INITIATED"}` | El contrato de este endpoint solo documenta 200, 401, 404 y 405. |
| DELETE users id – inexistente | 404 | 500 | Error del servidor al borrar un usuario que no existe. Debería ser 404. |

Estas dos pruebas se dejaron fallando a propósito porque la API no cumple lo esperado.

## Otras observaciones

- `DELETE /favorites/{id}` con un id que no existe responde 204, no 404. El contrato incluye 204, así que la prueba espera 204.
- `PATCH /users/{id}` con un id que no existe responde 403 (está en el contrato). La prueba acepta 403 o 404.
- `POST /users/forgot-password` con el body vacío responde 404. Con un correo no registrado responde 422, que es el caso que quedó en la colección.
- `QUERY /brands/search` respondió 500 una vez durante las pruebas manuales y después 200 en todos los intentos.

## Resumen

Se ejecutaron las 5 carpetas sobre la API real y el Mock Server local. Los 8 flujos por API cubren las 70 operaciones de los tags Brand, Category, Product, Cart, Favorite, Invoice, Report y User. La matriz de roles dio los códigos esperados en las 18 combinaciones. El flujo encadenado pasó completo, también ejecutando solo su carpeta. Los 10 esquemas validaron las respuestas reales y detectaron el defecto de los 10 mocks. Los dos fallos son hallazgos de la API, no errores de la colección.

## Detalle

PASÓ: GET brands – listar – 200 | Código esperado 200
PASÓ: GET brands – listar – 200 | La lista de marcas no está vacía
PASÓ: GET brands id – consultar – 200 | Código esperado 200
PASÓ: GET brands id – consultar – 200 | Devuelve la marca pedida
PASÓ: GET brands search – buscar Forge – 200 | Código esperado 200
PASÓ: GET brands search – buscar Forge – 200 | Encuentra la marca ForgeFlex Tools
PASÓ: QUERY brands search – buscar Forge – 200 | Código esperado 200
PASÓ: QUERY brands search – buscar Forge – 200 | Encuentra la marca ForgeFlex Tools
PASÓ: POST brands – crear marca temporal – 201 | Código esperado 201
PASÓ: POST brands – crear marca temporal – 201 | Devuelve el id de la marca creada
PASÓ: PUT brands id – actualizar marca temporal – 200 | Código esperado 200
PASÓ: PATCH brands id – cambiar nombre de la marca temporal – 200 | Código esperado 200
PASÓ: POST users login – admin – 200 | Código esperado 200
PASÓ: POST users login – admin – 200 | Token JWT recibido
PASÓ: DELETE brands id – borrar marca temporal – 204 | Código esperado 204
PASÓ: GET categories – listar – 200 | Código esperado 200
PASÓ: GET categories – listar – 200 | La lista de categorías no está vacía
PASÓ: GET categories tree – árbol – 200 | Código esperado 200
PASÓ: GET categories tree – árbol – 200 | Las categorías principales traen sub_categories
PASÓ: QUERY categories tree – árbol – 200 | Código esperado 200
PASÓ: QUERY categories tree – árbol – 200 | Devuelve una lista
PASÓ: GET categories tree id – rama de una categoría – 200 | Código esperado 200
PASÓ: GET categories tree id – rama de una categoría – 200 | Devuelve la categoría pedida
PASÓ: GET categories search – buscar Hand – 200 | Código esperado 200
PASÓ: GET categories search – buscar Hand – 200 | Encuentra Hand Tools
PASÓ: QUERY categories search – buscar Hand – 200 | Código esperado 200
PASÓ: QUERY categories search – buscar Hand – 200 | Encuentra Hand Tools
PASÓ: POST categories – crear categoría temporal – 201 | Código esperado 201
PASÓ: POST categories – crear categoría temporal – 201 | Devuelve el id de la categoría creada
PASÓ: PUT categories id – actualizar categoría temporal – 200 | Código esperado 200
PASÓ: PATCH categories id – cambiar nombre de la categoría temporal – 200 | Código esperado 200
PASÓ: POST users login – admin – 200 | Código esperado 200
PASÓ: POST users login – admin – 200 | Token JWT recibido
PASÓ: DELETE categories id – borrar categoría temporal – 204 | Código esperado 204
PASÓ: GET products – listar – 200 | Código esperado 200
PASÓ: GET products – listar – 200 | La lista de productos no está vacía
PASÓ: GET products – listar – 200 | Hay un producto con stock para usar después
PASÓ: QUERY products – página 1 – 200 | Código esperado 200
PASÓ: QUERY products – página 1 – 200 | Devuelve la página 1
PASÓ: GET products id – detalle – 200 | Código esperado 200
PASÓ: GET products id – detalle – 200 | Devuelve el producto pedido
PASÓ: GET products id related – relacionados – 200 | Código esperado 200
PASÓ: GET products id related – relacionados – 200 | Devuelve una lista
PASÓ: GET products search – buscar hammer – 200 | Código esperado 200
PASÓ: GET products search – buscar hammer – 200 | Encuentra al menos un martillo
PASÓ: QUERY products search – buscar hammer – 200 | Código esperado 200
PASÓ: QUERY products search – buscar hammer – 200 | Encuentra al menos un martillo
PASÓ: POST products – sin datos obligatorios – 422 | Código esperado 422
PASÓ: POST products – sin datos obligatorios – 422 | Indica que falta el nombre
PASÓ: PUT products id – inexistente – 404 | Código esperado 404
PASÓ: PATCH products id – inexistente – 404 | Código esperado 404
PASÓ: POST users login – admin – 200 | Código esperado 200
PASÓ: POST users login – admin – 200 | Token JWT recibido
PASÓ: DELETE products id – inexistente – 404 | Código esperado 404
PASÓ: GET products – elegir producto con stock – 200 | Código esperado 200
PASÓ: GET products – elegir producto con stock – 200 | La lista de productos no está vacía
PASÓ: GET products – elegir producto con stock – 200 | Hay un producto con stock para usar después
PASÓ: POST carts – crear carrito – 201 | Código esperado 201
PASÓ: POST carts – crear carrito – 201 | Devuelve el id del carrito
PASÓ: POST carts id – agregar producto – 200 | Código esperado 200
PASÓ: POST carts id – agregar producto – 200 | Confirma que el producto se agregó
PASÓ: GET carts id – producto con cantidad 1 – 200 | Código esperado 200
PASÓ: GET carts id – producto con cantidad 1 – 200 | El carrito tiene el producto con cantidad 1
PASÓ: PUT carts id product quantity – cambiar a 2 – 200 | Código esperado 200
PASÓ: DELETE carts id product id – retirar producto – 204 | Código esperado 204
PASÓ: DELETE carts id – borrar carrito – 204 | Código esperado 204
PASÓ: POST users login – usuario común – 200 | Código esperado 200
PASÓ: POST users login – usuario común – 200 | Token JWT recibido
PASÓ: GET favorites – listar – 200 | Código esperado 200
PASÓ: GET favorites – listar – 200 | Devuelve una lista
PASÓ: POST favorites – producto inexistente – 422 | Código esperado 422
PASÓ: POST favorites – producto inexistente – 422 | El error es sobre product_id
PASÓ: GET favorites id – inexistente – 404 | Código esperado 404
PASÓ: DELETE favorites id – inexistente – 204 | Código esperado 204
PASÓ: POST users login – usuario común – 200 | Código esperado 200
PASÓ: POST users login – usuario común – 200 | Token JWT recibido
PASÓ: GET invoices – listar – 200 | Código esperado 200
PASÓ: GET invoices – listar – 200 | Trae la lista paginada (data)
PASÓ: POST invoices – sin datos de pago – 422 | Código esperado 422
PASÓ: POST invoices – sin datos de pago – 422 | Pide el método de pago
PASÓ: POST invoices guest – sin datos – 422 | Código esperado 422
PASÓ: POST invoices guest – sin datos – 422 | Pide el método de pago
PASÓ: GET invoices id – inexistente – 404 | Código esperado 404
PASÓ: PUT invoices id – sin datos – 422 | Código esperado 422
PASÓ: PATCH invoices id – inexistente – 404 | Código esperado 404
PASÓ: GET invoices número download-pdf – inexistente – 404 | Código esperado 404
FALLÓ: GET invoices número download-pdf-status – inexistente – 404 | Código esperado 404 → expected response to have status code 404 but got 400
PASÓ: POST users login – admin – 200 | Código esperado 200
PASÓ: POST users login – admin – 200 | Token JWT recibido
PASÓ: PUT invoices id status – inexistente – 404 | Código esperado 404
PASÓ: GET invoices search – buscar INV – 200 | Código esperado 200
PASÓ: GET invoices search – buscar INV – 200 | Trae la lista paginada (data)
PASÓ: QUERY invoices search – buscar INV – 200 | Código esperado 200
PASÓ: QUERY invoices search – buscar INV – 200 | Trae la lista paginada (data)
PASÓ: POST users login – admin – 200 | Código esperado 200
PASÓ: POST users login – admin – 200 | Token JWT recibido
PASÓ: GET reports total-sales-per-country – admin – 200 | Código esperado 200
PASÓ: GET reports total-sales-per-country – admin – 200 | Devuelve una lista
PASÓ: GET reports top10-purchased-products – admin – 200 | Código esperado 200
PASÓ: GET reports top10-purchased-products – admin – 200 | Devuelve una lista
PASÓ: GET reports top10-best-selling-categories – admin – 200 | Código esperado 200
PASÓ: GET reports top10-best-selling-categories – admin – 200 | Devuelve una lista
PASÓ: GET reports total-sales-of-years – admin – 200 | Código esperado 200
PASÓ: GET reports total-sales-of-years – admin – 200 | Devuelve una lista
PASÓ: GET reports average-sales-per-month – admin – 200 | Código esperado 200
PASÓ: GET reports average-sales-per-month – admin – 200 | Devuelve una lista
PASÓ: GET reports average-sales-per-week – admin – 200 | Código esperado 200
PASÓ: GET reports average-sales-per-week – admin – 200 | Devuelve una lista
PASÓ: GET reports customers-by-country – admin – 200 | Código esperado 200
PASÓ: GET reports customers-by-country – admin – 200 | Devuelve una lista
PASÓ: POST users login – usuario común – 200 | Código esperado 200
PASÓ: POST users login – usuario común – 200 | Token JWT recibido
PASÓ: GET users me – perfil – 200 | Código esperado 200
PASÓ: GET users me – perfil – 200 | El perfil es del usuario que hizo login
PASÓ: POST users register – datos incompletos – 422 | Código esperado 422
PASÓ: POST users register – datos incompletos – 422 | Pide el nombre
PASÓ: POST users forgot-password – correo no registrado – 422 | Código esperado 422
PASÓ: POST users forgot-password – correo no registrado – 422 | El error es sobre el email
PASÓ: POST users change-password – sin token – 401 | Código esperado 401
PASÓ: GET users refresh – renovar token – 200 | Código esperado 200
PASÓ: GET users refresh – renovar token – 200 | Devuelve un token nuevo
PASÓ: GET users logout – cerrar sesión – 200 | Código esperado 200
PASÓ: POST users login – admin – 200 | Código esperado 200
PASÓ: POST users login – admin – 200 | Token JWT recibido
PASÓ: GET users – listar – 200 | Código esperado 200
PASÓ: GET users – listar – 200 | Trae la lista paginada (data)
PASÓ: GET users id – inexistente – 404 | Código esperado 404
PASÓ: PUT users id – sin datos – 422 | Código esperado 422
PASÓ: PUT users id – sin datos – 422 | Pide el nombre
PASÓ: PATCH users id – inexistente – 403 o 404 | Código esperado 403 o 404
FALLÓ: DELETE users id – inexistente – 404 | Código esperado 404 → expected response to have status code 404 but got 500
PASÓ: GET users search – buscar Jane – 200 | Código esperado 200
PASÓ: GET users search – buscar Jane – 200 | Encuentra a Jane
PASÓ: QUERY users search – buscar Jane – 200 | Código esperado 200
PASÓ: QUERY users search – buscar Jane – 200 | Encuentra a Jane
PASÓ: POST users login – usuario común – 200 | POST users login – usuario común – 200
PASÓ: POST users login – usuario común – 200 | Trae access_token (JWT de 3 partes)
PASÓ: POST users login – usuario común – 200 | expires_in es un numero mayor que 0
PASÓ: POST users login – usuario común – 200 | El token trae iat y exp (exp posterior a iat)
PASÓ: POST users login – usuario común – 200 | El rol dentro del token es user
PASÓ: POST users login – admin – 200 | POST users login – admin – 200
PASÓ: POST users login – admin – 200 | Trae access_token (JWT de 3 partes)
PASÓ: POST users login – admin – 200 | expires_in es un numero mayor que 0
PASÓ: POST users login – admin – 200 | El token trae iat y exp (exp posterior a iat)
PASÓ: POST users login – admin – 200 | El rol dentro del token es admin
PASÓ: GET brands – sin token – 200 | GET brands – sin token – 200
PASÓ: GET users me – sin token – 401 | GET users me – sin token – 401
PASÓ: GET users – sin token – 401 | GET users – sin token – 401
PASÓ: GET reports total-sales-per-country – sin token – 401 | GET reports total-sales-per-country – sin token – 401
PASÓ: DELETE brands id-inexistente-000 – sin token – 401 | DELETE brands id-inexistente-000 – sin token – 401
PASÓ: GET invoices – sin token – 401 | GET invoices – sin token – 401
PASÓ: GET brands – usuario común – 200 | GET brands – usuario común – 200
PASÓ: GET users me – usuario común – 200 | GET users me – usuario común – 200
PASÓ: GET users me – usuario común – 200 | El perfil trae id y el email esperado
PASÓ: GET users – usuario común – 403 | GET users – usuario común – 403
PASÓ: GET reports total-sales-per-country – usuario común – 403 | GET reports total-sales-per-country – usuario común – 403
PASÓ: DELETE brands id-inexistente-000 – usuario común – 403 | DELETE brands id-inexistente-000 – usuario común – 403
PASÓ: GET invoices – usuario común – 200 | GET invoices – usuario común – 200
PASÓ: GET invoices – usuario común – 200 | La respuesta trae la lista paginada (data)
PASÓ: GET brands – admin – 200 | GET brands – admin – 200
PASÓ: GET users me – admin – 200 | GET users me – admin – 200
PASÓ: GET users me – admin – 200 | El perfil trae id y el email esperado
PASÓ: GET users – admin – 200 | GET users – admin – 200
PASÓ: GET reports total-sales-per-country – admin – 200 | GET reports total-sales-per-country – admin – 200
PASÓ: DELETE brands id-inexistente-000 – admin – 404 | DELETE brands id-inexistente-000 – admin – 404
PASÓ: GET invoices – admin – 200 | GET invoices – admin – 200
PASÓ: GET invoices – admin – 200 | La respuesta trae la lista paginada (data)
PASÓ: GET users idAdmin – admin – 200 | GET users idAdmin – admin – 200
PASÓ: GET users idAdmin – admin – 200 | Devuelve el usuario pedido (idAdmin)
PASÓ: GET users idAdmin – usuario común – 403 o 404 | GET users idAdmin – usuario común – 403 o 404
PASÓ: GET users idAdmin – usuario común – 403 o 404 | Nunca devuelve 200 con datos ajenos
PASÓ: GET users idAdmin – usuario común – 403 o 404 | El cuerpo no contiene el email del admin
PASÓ: GET users idAdmin – sin token – 401 | GET users idAdmin – sin token – 401
PASÓ: GET users me – token abc – 401 | GET users me – token abc – 401
PASÓ: GET users me – token alterado – 401 | GET users me – token alterado – 401
PASÓ: GET users me – sin palabra Bearer – 401 | GET users me – sin palabra Bearer – 401
PASÓ: GET users me – esquema Basic – 401 | GET users me – esquema Basic – 401
PASÓ: GET users me – cabecera Authorisation mal escrita – 401 | GET users me – cabecera Authorisation mal escrita – 401
PASÓ: 01 POST users login – usuario común – 200 | Código esperado 200
PASÓ: 01 POST users login – usuario común – 200 | Token JWT recibido
PASÓ: 02 GET users me – perfil del usuario común – 200 | Código esperado 200
PASÓ: 02 GET users me – perfil del usuario común – 200 | El perfil es del usuario que hizo login
PASÓ: 03 GET products – elegir producto con stock – 200 | Código esperado 200
PASÓ: 03 GET products – elegir producto con stock – 200 | La lista de productos no está vacía
PASÓ: 03 GET products – elegir producto con stock – 200 | Hay un producto con stock para usar después
PASÓ: 04 POST carts – crear carrito – 201 | Código esperado 201
PASÓ: 04 POST carts – crear carrito – 201 | Devuelve el id del carrito
PASÓ: 05 POST carts id – agregar producto – 200 | Código esperado 200
PASÓ: 05 POST carts id – agregar producto – 200 | Confirma que el producto se agregó
PASÓ: 06 GET carts id – producto con cantidad 1 – 200 | Código esperado 200
PASÓ: 06 GET carts id – producto con cantidad 1 – 200 | El carrito tiene el producto con cantidad 1
PASÓ: 07 PUT carts id product quantity – cambiar a 2 – 200 | Código esperado 200
PASÓ: 08 GET carts id – producto con cantidad 2 – 200 | Código esperado 200
PASÓ: 08 GET carts id – producto con cantidad 2 – 200 | La cantidad cambió a 2
PASÓ: 09 DELETE carts id product id – retirar producto – 204 | Código esperado 204
PASÓ: 10 DELETE carts id – borrar carrito – 204 | Código esperado 204
PASÓ: 11 GET users logout – cerrar sesión – 200 | Código esperado 200
PASÓ: 00 POST users login – usuario común – 200 | Código esperado 200
PASÓ: 00 POST users login – usuario común – 200 | Token JWT recibido
PASÓ: 01 GET brands – esquema – 200 | Código esperado 200
PASÓ: 01 GET brands – esquema – 200 | La respuesta cumple el esquema
PASÓ: 02 GET brands id – esquema – 200 | Código esperado 200
PASÓ: 02 GET brands id – esquema – 200 | La respuesta cumple el esquema
PASÓ: 03 GET categories – esquema – 200 | Código esperado 200
PASÓ: 03 GET categories – esquema – 200 | La respuesta cumple el esquema
PASÓ: 04 GET categories tree – esquema – 200 | Código esperado 200
PASÓ: 04 GET categories tree – esquema – 200 | La respuesta cumple el esquema
PASÓ: 05 GET products – esquema – 200 | Código esperado 200
PASÓ: 05 GET products – esquema – 200 | La respuesta cumple el esquema
PASÓ: 06 GET products id – esquema – 200 | Código esperado 200
PASÓ: 06 GET products id – esquema – 200 | La respuesta cumple el esquema
PASÓ: 07 GET products id related – esquema – 200 | Código esperado 200
PASÓ: 07 GET products id related – esquema – 200 | La respuesta cumple el esquema
PASÓ: 08 GET users me – esquema – 200 | Código esperado 200
PASÓ: 08 GET users me – esquema – 200 | La respuesta cumple el esquema
PASÓ: 09 GET favorites – esquema – 200 | Código esperado 200
PASÓ: 09 GET favorites – esquema – 200 | La respuesta cumple el esquema
PASÓ: 10 GET invoices – esquema – 200 | Código esperado 200
PASÓ: 10 GET invoices – esquema – 200 | La respuesta cumple el esquema
PASÓ: 01 MOCK GET brands – detecta el id numérico | Mock GET /brands responde 200
PASÓ: 01 MOCK GET brands – detecta el id numérico | El esquema detecta el id numérico (to.throw)
PASÓ: 02 MOCK GET brands 1 – detecta que falta slug | Mock GET /brands/1 responde 200
PASÓ: 02 MOCK GET brands 1 – detecta que falta slug | El esquema detecta que falta slug (to.throw)
PASÓ: 03 MOCK GET categories – detecta el name booleano | Mock GET /categories responde 200
PASÓ: 03 MOCK GET categories – detecta el name booleano | El esquema detecta el name booleano (to.throw)
PASÓ: 04 MOCK GET categories tree – detecta un objeto en vez de lista | Mock GET /categories/tree responde 200
PASÓ: 04 MOCK GET categories tree – detecta un objeto en vez de lista | El esquema detecta un objeto en vez de lista (to.throw)
PASÓ: 05 MOCK GET products – detecta data como objeto | Mock GET /products responde 200
PASÓ: 05 MOCK GET products – detecta data como objeto | El esquema detecta data como objeto (to.throw)
PASÓ: 06 MOCK GET products 1 – detecta el precio como texto | Mock GET /products/1 responde 200
PASÓ: 06 MOCK GET products 1 – detecta el precio como texto | El esquema detecta el precio como texto (to.throw)
PASÓ: 07 MOCK GET products 1 related – detecta que falta price | Mock GET /products/1/related responde 200
PASÓ: 07 MOCK GET products 1 related – detecta que falta price | El esquema detecta que falta price (to.throw)
PASÓ: 08 MOCK GET users me – detecta que falta email | Mock GET /users/me responde 200
PASÓ: 08 MOCK GET users me – detecta que falta email | El esquema detecta que falta email (to.throw)
PASÓ: 09 MOCK GET favorites – detecta el product_id numérico | Mock GET /favorites responde 200
PASÓ: 09 MOCK GET favorites – detecta el product_id numérico | El esquema detecta el product_id numérico (to.throw)
PASÓ: 10 MOCK GET invoices – detecta current_page como texto | Mock GET /invoices responde 200
PASÓ: 10 MOCK GET invoices – detecta current_page como texto | El esquema detecta current_page como texto (to.throw)
