// Petición: GET users logout – token nuevo – 200
// Carpeta: 03 Cierre de sesión
// Dónde va: pestaña Scripts → After response (Post-response)

const data = (() => { try { return pm.response.json(); } catch (e) { return {}; } })();
pm.test("GET users logout – token nuevo – 200", () => pm.response.to.have.status(200));
pm.test("Trae un mensaje de cierre de sesion", () => pm.expect(data.message).to.be.a("string").and.not.empty);
