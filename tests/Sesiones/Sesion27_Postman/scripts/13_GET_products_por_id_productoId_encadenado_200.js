// Petición: GET products por id – productoId encadenado – 200
// Carpeta: 05 Encadenado de peticiones
// Dónde va: pestaña Scripts → After response (Post-response)

const data = (() => { try { return pm.response.json(); } catch (e) { return {}; } })();
pm.test("GET products por id – productoId encadenado – 200", () => pm.response.to.have.status(200));
pm.test("El recurso devuelto es el pedido (id encadenado)", () => pm.expect(data.id).to.eql(pm.environment.get("productoId")));
