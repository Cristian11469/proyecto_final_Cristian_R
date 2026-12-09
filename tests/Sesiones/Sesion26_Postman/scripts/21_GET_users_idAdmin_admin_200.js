// Petición: GET users idAdmin – admin – 200
// Carpeta: 04 accesos no autorizados (datos de otro usuario)
// Dónde va: pestaña Scripts → After response (Post-response)

const data = (() => { try { return pm.response.json(); } catch (e) { return {}; } })();
pm.test("GET users idAdmin – admin – 200", () => pm.response.to.have.status(200));
pm.test("Devuelve el usuario pedido (idAdmin)", () => pm.expect(data.id).to.eql(pm.environment.get("idAdmin")));
