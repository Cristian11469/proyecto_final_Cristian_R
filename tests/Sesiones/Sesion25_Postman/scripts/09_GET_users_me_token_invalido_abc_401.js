// Petición: GET users me – token inválido (abc) – 401
// Carpeta: 03 Negativos de autenticación (401)
// Dónde va: pestaña Scripts → After response (Post-response)

pm.test("GET users me – token inválido (abc) – 401", () => pm.response.to.have.status(401));
