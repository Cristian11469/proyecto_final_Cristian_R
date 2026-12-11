// Petición: GET brands – sin token – 200
// Carpeta: 01 sin token
// Dónde va: pestaña Scripts → After response (Post-response)

pm.test("GET brands – sin token – 200", () => pm.response.to.have.status(200));
