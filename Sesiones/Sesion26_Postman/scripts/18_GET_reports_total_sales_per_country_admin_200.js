// Petición: GET reports total-sales-per-country – admin – 200
// Carpeta: 03 como admin
// Dónde va: pestaña Scripts → After response (Post-response)

pm.test("GET reports total-sales-per-country – admin – 200", () => pm.response.to.have.status(200));
