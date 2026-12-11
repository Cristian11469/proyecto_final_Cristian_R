// Helper de reporte de ejecución S29 (libreta en variable reporteS29)
const registrar = (estado, texto) => pm.environment.set(
  "reporteS29",
  (pm.environment.get("reporteS29") || "") + estado + ": " + pm.info.requestName + " | " + texto + "\n"
);
const prueba = (nombre, fn) => pm.test(nombre, () => {
  try {
    fn();
    registrar("PASÓ", nombre);
  } catch (e) {
    registrar("FALLÓ", nombre + " → " + e.message);
    throw e;
  }
});
const data = (() => { try { return pm.response.json(); } catch (e) { return {}; } })();
prueba("Código esperado 200 en GET /products", () => pm.response.to.have.status(200));
prueba("Lista de productos no vacía y guarda productoId", () => {
  pm.expect(data.data).to.be.an("array").and.not.empty;
  pm.environment.set("productoId", data.data[0].id);
});
