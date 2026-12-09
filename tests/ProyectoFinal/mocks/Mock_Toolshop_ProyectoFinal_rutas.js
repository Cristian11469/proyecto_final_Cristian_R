// Mock Toolshop Proyecto Final (Mock Server local de Postman, puerto http://localhost:4500)
// Borrar todo el contenido del editor del mock, pegar este archivo completo y pulsar Start.
// Cada ruta devuelve una respuesta con un defecto a propósito para que el esquema lo detecte.

const http = require("http");

const JSON_HEADER = { "Content-Type": "application/json" };

const server = http.createServer(async (req, res) => {
  const method = req.method;
  const url = req.url.split("?")[0];

  // @endpoint GET /brands (defecto: el id numérico)
  if (method === "GET" && url === "/brands") {
    res.writeHead(200, JSON_HEADER);
    return res.end(JSON.stringify([
      {
        id: 1,
        name: "ForgeFlex Tools",
        slug: "forgeflex-tools"
      }
    ]));
  }

  // @endpoint GET /brands/1 (defecto: que falta slug)
  if (method === "GET" && url === "/brands/1") {
    res.writeHead(200, JSON_HEADER);
    return res.end(JSON.stringify({
      id: "01BRAND000000000000000000",
      name: "ForgeFlex Tools"
    }));
  }

  // @endpoint GET /categories (defecto: el name booleano)
  if (method === "GET" && url === "/categories") {
    res.writeHead(200, JSON_HEADER);
    return res.end(JSON.stringify([
      {
        id: "01CAT0000000000000000000",
        name: false,
        slug: "hand-tools"
      }
    ]));
  }

  // @endpoint GET /categories/tree (defecto: un objeto en vez de lista)
  if (method === "GET" && url === "/categories/tree") {
    res.writeHead(200, JSON_HEADER);
    return res.end(JSON.stringify({
      id: "01CAT0000000000000000000",
      name: "Hand Tools",
      slug: "hand-tools",
      sub_categories: []
    }));
  }

  // @endpoint GET /products (defecto: data como objeto)
  if (method === "GET" && url === "/products") {
    res.writeHead(200, JSON_HEADER);
    return res.end(JSON.stringify({
      current_page: 1,
      data: {},
      total: 1
    }));
  }

  // @endpoint GET /products/1 (defecto: el precio como texto)
  if (method === "GET" && url === "/products/1") {
    res.writeHead(200, JSON_HEADER);
    return res.end(JSON.stringify({
      id: "01PROD000000000000000000",
      name: "Combination Pliers",
      price: "14.15",
      in_stock: true,
      brand: {
        id: "01BRAND000000000000000000",
        name: "ForgeFlex Tools"
      },
      category: {
        id: "01CAT0000000000000000000",
        name: "Pliers"
      }
    }));
  }

  // @endpoint GET /products/1/related (defecto: que falta price)
  if (method === "GET" && url === "/products/1/related") {
    res.writeHead(200, JSON_HEADER);
    return res.end(JSON.stringify([
      {
        id: "01PROD000000000000000002",
        name: "Pliers"
      }
    ]));
  }

  // @endpoint GET /users/me (defecto: que falta email)
  if (method === "GET" && url === "/users/me") {
    res.writeHead(200, JSON_HEADER);
    return res.end(JSON.stringify({
      id: "01USER000000000000000000",
      first_name: "Jane",
      last_name: "Doe"
    }));
  }

  // @endpoint GET /favorites (defecto: el product_id numérico)
  if (method === "GET" && url === "/favorites") {
    res.writeHead(200, JSON_HEADER);
    return res.end(JSON.stringify([
      {
        id: "01FAV0000000000000000000",
        user_id: "01USER000000000000000000",
        product_id: 12345
      }
    ]));
  }

  // @endpoint GET /invoices (defecto: current_page como texto)
  if (method === "GET" && url === "/invoices") {
    res.writeHead(200, JSON_HEADER);
    return res.end(JSON.stringify({
      current_page: "1",
      data: [],
      total: 0
    }));
  }

  // Cualquier otra ruta
  res.writeHead(404, JSON_HEADER);
  return res.end(JSON.stringify({ message: "Ruta no encontrada en el mock" }));
});

server.listen(4500, () => {
  console.log("Mock Toolshop Proyecto Final en http://localhost:4500");
});
