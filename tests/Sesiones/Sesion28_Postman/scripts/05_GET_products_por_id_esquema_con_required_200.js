pm.test("GET products por id – responde 200", () => pm.response.to.have.status(200));
const esquema = {
  "type": "object",
  "properties": {
    "id": { "type": "string" },
    "name": { "type": "string" },
    "description": { "type": ["string", "null"] },
    "price": { "type": "number" },
    "is_location_offer": { "type": "boolean" },
    "is_rental": { "type": "boolean" },
    "in_stock": { "type": "boolean" },
    "brand": { "type": ["object", "null"] },
    "category": { "type": ["object", "null"] }
  },
  "required": ["id", "name", "price"]
};
pm.test("Cumple el esquema de GET /products/{{productoId}} (con required)", () => {
  pm.response.to.have.jsonSchema(esquema);
});
