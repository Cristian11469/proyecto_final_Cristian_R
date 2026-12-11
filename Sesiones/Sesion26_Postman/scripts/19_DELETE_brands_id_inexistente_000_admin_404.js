// Petición: DELETE brands id-inexistente-000 – admin – 404
// Carpeta: 03 como admin
// Dónde va: pestaña Scripts → After response (Post-response)

pm.test("DELETE brands id-inexistente-000 – admin – 404", () => pm.response.to.have.status(404));
