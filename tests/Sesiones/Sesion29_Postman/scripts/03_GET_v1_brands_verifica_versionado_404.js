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
prueba("Toolshop no versiona en ruta (/v1/brands devuelve 404)", () => {
  pm.response.to.have.status(404);
});
prueba("Variable apiVersion documenta la edición 5.0.0 del contrato", () => {
  pm.expect(pm.environment.get("apiVersion")).to.eql("5.0.0");
});
