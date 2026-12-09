// Petición: GET invoices – usuario común – 200
// Carpeta: 02 como usuario
// Dónde va: pestaña Scripts → After response (Post-response)

const data = (() => { try { return pm.response.json(); } catch (e) { return {}; } })();
pm.test("GET invoices – usuario común – 200", () => pm.response.to.have.status(200));
pm.test("La respuesta trae la lista paginada (data)", () => pm.expect(data.data).to.be.an("array"));
