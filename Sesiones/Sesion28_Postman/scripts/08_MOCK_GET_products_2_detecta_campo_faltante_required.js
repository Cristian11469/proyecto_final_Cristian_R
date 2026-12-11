pm.test("Mock GET /products/2 – responde 200", () => pm.response.to.have.status(200));
const esquema = {
  "type": "object",
  "properties": {
    "id": { "type": "string" },
    "name": { "type": "string" },
    "price": { "type": "number" },
    "in_stock": { "type": "boolean" }
  }
};
pm.test("Sin required, la falta del precio pasa", () => {
  pm.response.to.have.jsonSchema(esquema);
});
const conRequired = Object.assign({}, esquema, { required: ["id", "name", "price"] });
pm.test("Con required, el esquema detecta la falta de price", () => {
  pm.expect(() => pm.response.to.have.jsonSchema(conRequired)).to.throw();
});
