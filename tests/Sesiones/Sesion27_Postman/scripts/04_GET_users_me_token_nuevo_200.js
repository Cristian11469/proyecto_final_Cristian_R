// Petición: GET users me – token nuevo – 200
// Carpeta: 02 Renovación
// Dónde va: pestaña Scripts → After response (Post-response)

const data = (() => { try { return pm.response.json(); } catch (e) { return {}; } })();
pm.test("GET users me – token nuevo – 200", () => pm.response.to.have.status(200));
pm.test("El perfil trae id y el email esperado", () => {
  pm.expect(data).to.have.property("id");
  pm.expect(data.email).to.eql(pm.environment.get("email"));
});
const restante = (Number(pm.environment.get("tokenExpira")) - Date.now()) / 60000;
console.log("Minutos de vida restantes (aprox.):", restante.toFixed(1));
