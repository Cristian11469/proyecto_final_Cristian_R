// Petición: GET users logout – cierre de la nueva sesión – 200
// Carpeta: 06 Nueva sesión tras el logout
// Dónde va: pestaña Scripts → After response (Post-response)

const data = (() => { try { return pm.response.json(); } catch (e) { return {}; } })();
pm.test("GET users logout – cierre de la nueva sesión – 200", () => pm.response.to.have.status(200));
pm.test("Trae un mensaje de cierre de sesion", () => pm.expect(data.message).to.be.a("string").and.not.empty);
