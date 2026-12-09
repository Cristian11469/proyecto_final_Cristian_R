// Petición: DELETE brands id-inexistente-000 – sin token – 401
// Carpeta: 01 sin token
// Dónde va: pestaña Scripts → After response (Post-response)

pm.test("DELETE brands id-inexistente-000 – sin token – 401", () => pm.response.to.have.status(401));
