// Petición: GET invoices – con token – 200
// Carpeta: 01 Autenticación (login y perfil)
// Dónde va: pestaña Scripts → After response (Post-response)

const data = (() => { try { return pm.response.json(); } catch (e) { return {}; } })();
pm.test("GET invoices – con token – 200", () => pm.response.to.have.status(200));
pm.test("La respuesta trae la lista paginada (data)", () => pm.expect(data.data).to.be.an("array"));
