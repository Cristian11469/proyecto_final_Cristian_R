// Código para pegar dentro de "Mock Toolshop S28" en Postman (puerto http://localhost:4500)
// Debajo de // @endpoint POST /cart/items

// @endpoint GET /products/1
if (method === "GET" && url === "/products/1") {
  res.writeHead(200, JSON_HEADER);
  return res.end(JSON.stringify({
    id: "1",
    name: "Pliers",
    price: "14.99",
    in_stock: true
  }));
}

// @endpoint GET /products/2
if (method === "GET" && url === "/products/2") {
  res.writeHead(200, JSON_HEADER);
  return res.end(JSON.stringify({
    id: "2",
    name: "Hammer",
    in_stock: true
  }));
}

// @endpoint GET /favorites (Laboratorio Parte 4 - defecto: product_id como número en vez de string)
if (method === "GET" && url === "/favorites") {
  res.writeHead(200, JSON_HEADER);
  return res.end(JSON.stringify([
    {
      id: "fav-01",
      user_id: "usr-01",
      product_id: 12345
    }
  ]));
}
