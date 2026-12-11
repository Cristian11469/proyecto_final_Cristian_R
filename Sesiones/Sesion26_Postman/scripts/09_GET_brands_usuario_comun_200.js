// Petición: GET brands – usuario común – 200
// Carpeta: 02 como usuario
// Dónde va: pestaña Scripts → After response (Post-response)

pm.test("GET brands – usuario común – 200", () => pm.response.to.have.status(200));
