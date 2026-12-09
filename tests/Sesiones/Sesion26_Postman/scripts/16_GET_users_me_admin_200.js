// Petición: GET users me – admin – 200
// Carpeta: 03 como admin
// Dónde va: pestaña Scripts → After response (Post-response)

const data = (() => { try { return pm.response.json(); } catch (e) { return {}; } })();
pm.test("GET users me – admin – 200", () => pm.response.to.have.status(200));
pm.test("El perfil trae id y el email esperado", () => {
  pm.expect(data).to.have.property("id");
  pm.expect(data.email).to.eql(pm.environment.get("emailAdmin"));
});
if (pm.response.code === 200) {
  pm.environment.set("idAdmin", data.id);
}
