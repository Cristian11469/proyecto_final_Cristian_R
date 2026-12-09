// Petición: GET products por marca – 200
// Carpeta: 02 Catálogo (productos y marcas)
// Dónde va: pestaña Scripts → After response (Post-response)

const data = (() => { try { return pm.response.json(); } catch (e) { return {}; } })();
pm.test("GET products por marca – 200", () => pm.response.to.have.status(200));
pm.test("Todos los productos devueltos son de la marca pedida", () => {
  pm.expect(data.data).to.be.an("array");
  data.data.forEach((p) => pm.expect(p.brand.id).to.eql(pm.environment.get("brandId")));
});
