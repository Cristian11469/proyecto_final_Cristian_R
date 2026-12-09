// Petición: GET users idAdmin – usuario común – 403 o 404
// Carpeta: 04 accesos no autorizados (datos de otro usuario)
// Dónde va: pestaña Scripts → After response (Post-response)

const data = (() => { try { return pm.response.json(); } catch (e) { return {}; } })();
pm.test("GET users idAdmin – usuario común – 403 o 404", () => pm.expect([403, 404]).to.include(pm.response.code));
pm.test("Nunca devuelve 200 con datos ajenos", () => pm.expect(pm.response.code).to.not.equal(200));
pm.test("El cuerpo no contiene el email del admin", () => pm.expect(JSON.stringify(data)).to.not.include(pm.environment.get("emailAdmin")));
