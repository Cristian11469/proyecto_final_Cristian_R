// Petición: GET reports total-sales-per-country – usuario común – 403
// Carpeta: 02 como usuario
// Dónde va: pestaña Scripts → After response (Post-response)

pm.test("GET reports total-sales-per-country – usuario común – 403", () => pm.response.to.have.status(403));
