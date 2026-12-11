pm.test("GET brands – responde 200", () => pm.response.to.have.status(200));
const esquema = {
  "type": "array",
  "items": {
    "type": "object",
    "properties": {
      "id": { "type": "string" },
      "name": { "type": "string" },
      "slug": { "type": "string" }
    },
    "required": ["id", "name", "slug"]
  }
};
pm.test("Cumple el esquema de brands (con required)", () => {
  pm.response.to.have.jsonSchema(esquema);
});
