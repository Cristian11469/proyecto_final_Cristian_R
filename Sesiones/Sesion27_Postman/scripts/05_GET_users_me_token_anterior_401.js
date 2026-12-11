// Petición: GET users me – token anterior – 401
// Carpeta: 02 Renovación
// Dónde va: pestaña Scripts → After response (Post-response)

pm.test("GET users me – token anterior – 401", () => pm.response.to.have.status(401));
