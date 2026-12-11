// Petición: GET users me – token nuevo tras logout – 401
// Carpeta: 03 Cierre de sesión
// Dónde va: pestaña Scripts → After response (Post-response)

pm.test("GET users me – token nuevo tras logout – 401", () => pm.response.to.have.status(401));
