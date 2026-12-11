const data = (() => { try { return pm.response.json(); } catch (e) { return {}; } })();
pm.test("GET products – lista y guarda productoId – 200", () => pm.response.to.have.status(200));
pm.test("data es una lista con productos", () => {
  pm.expect(data.data).to.be.an("array");
  pm.expect(data.data.length).to.be.above(0);
});
if (pm.response.code === 200 && Array.isArray(data.data) && data.data.length > 0) {
  pm.environment.set("productoId", data.data[0].id);
}
