pm.test("GET users me – responde 200", () => pm.response.to.have.status(200));
const esquema = {
  "type": "object",
  "properties": {
    "id": { "type": "string" },
    "first_name": { "type": "string" },
    "last_name": { "type": "string" },
    "email": { "type": "string" },
    "phone": { "type": ["string", "null"] },
    "dob": { "type": ["string", "null"] },
    "role": { "type": "string" }
  },
  "required": ["id", "email"]
};
pm.test("Cumple el esquema de GET /users/me (con required)", () => {
  pm.response.to.have.jsonSchema(esquema);
});
