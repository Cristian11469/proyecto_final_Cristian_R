// Petición: GET brands – lista y guarda brandId – 200
// Carpeta: 05 Encadenado de peticiones
// Dónde va: pestaña Scripts → After response (Post-response)

const data = (() => { try { return pm.response.json(); } catch (e) { return {}; } })();
const list = Array.isArray(data) ? data : (data.data || []);
pm.test("GET brands – lista y guarda brandId – 200", () => pm.response.to.have.status(200));
pm.test("Devuelve una lista de marcas con id", () => {
  pm.expect(list.length).to.be.above(0);
  pm.expect(list[0]).to.have.property("id");
});
if (pm.response.code === 200 && list.length > 0) {
  pm.environment.set("brandId", list[0].id);
}
