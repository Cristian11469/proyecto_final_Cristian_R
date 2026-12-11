// Petición: GET products por id – 200
// Carpeta: 02 Catálogo (productos y marcas)
// Dónde va: pestaña Scripts → After response (Post-response)

const data = (() => { try { return pm.response.json(); } catch (e) { return {}; } })();
pm.test("GET products por id – 200", () => pm.response.to.have.status(200));
pm.test("El recurso devuelto es el pedido (id encadenado)", () => pm.expect(data.id).to.eql(pm.environment.get("productoId")));
