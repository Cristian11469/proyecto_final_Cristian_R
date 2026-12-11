// Petición: GET users me – sin palabra Bearer – 401
// Carpeta: 05 tokens raros sobre GET users me
// Dónde va: pestaña Scripts → After response (Post-response)

pm.test("GET users me – sin palabra Bearer – 401", () => pm.response.to.have.status(401));
