pm.test("Mock GET /favorites – responde 200", () => pm.response.to.have.status(200));
const esquema = {
  "type": "array",
  "items": {
    "type": "object",
    "properties": {
      "id": { "type": "string" },
      "user_id": { "type": "string" },
      "product_id": { "type": "string" }
    },
    "required": ["id", "product_id"]
  }
};
pm.test("Lab Parte 4: El esquema detecta defecto en mock de /favorites", () => {
  pm.expect(() => pm.response.to.have.jsonSchema(esquema)).to.throw();
});
