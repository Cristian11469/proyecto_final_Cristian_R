pm.test("GET favorites – responde 200", () => pm.response.to.have.status(200));
const esquema = {
  "type": "array",
  "items": {
    "type": "object",
    "properties": {
      "id": { "type": "string" },
      "user_id": { "type": "string" },
      "product_id": { "type": "string" },
      "product": { "type": ["object", "null"] }
    },
    "required": ["id", "product_id"]
  }
};
pm.test("Cumple el esquema de GET /favorites (con required)", () => {
  pm.response.to.have.jsonSchema(esquema);
});
