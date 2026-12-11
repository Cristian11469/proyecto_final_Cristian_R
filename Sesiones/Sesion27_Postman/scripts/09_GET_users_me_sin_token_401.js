// Petición: GET users me – sin token – 401
// Carpeta: 04 Token inválido o vencido (401)
// Dónde va: pestaña Scripts → After response (Post-response)

pm.test("GET users me – sin token – 401", () => pm.response.to.have.status(401));
