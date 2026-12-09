pm.test("Mock GET /products/1 – responde 200", () => pm.response.to.have.status(200));
const esquema = {
  "type": "object",
  "properties": {
    "id": { "type": "string" },
    "name": { "type": "string" },
    "price": { "type": "number" },
    "in_stock": { "type": "boolean" }
  }
};
pm.test("El esquema detecta el precio como texto (to.throw)", () => {
  pm.expect(() => pm.response.to.have.jsonSchema(esquema)).to.throw();
});
