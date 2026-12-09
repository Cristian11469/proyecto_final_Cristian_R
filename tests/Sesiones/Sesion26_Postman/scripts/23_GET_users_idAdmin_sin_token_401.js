// Petición: GET users idAdmin – sin token – 401
// Carpeta: 04 accesos no autorizados (datos de otro usuario)
// Dónde va: pestaña Scripts → After response (Post-response)

pm.test("GET users idAdmin – sin token – 401", () => pm.response.to.have.status(401));
