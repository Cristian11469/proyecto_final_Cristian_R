// Petición: GET users me – nueva sesión – 200
// Carpeta: 06 Nueva sesión tras el logout
// Dónde va: pestaña Scripts → After response (Post-response)

const data = (() => { try { return pm.response.json(); } catch (e) { return {}; } })();
pm.test("GET users me – nueva sesión – 200", () => pm.response.to.have.status(200));
pm.test("El perfil trae id y el email esperado", () => {
  pm.expect(data).to.have.property("id");
  pm.expect(data.email).to.eql(pm.environment.get("email"));
});
const restante = (Number(pm.environment.get("tokenExpira")) - Date.now()) / 60000;
console.log("Minutos de vida restantes (aprox.):", restante.toFixed(1));
