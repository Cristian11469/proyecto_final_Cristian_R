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
// Esta petición falla a propósito (pide id inexistente esperando 200, API responde 404)
// Sirve para comprobar que el reporte registra FALLÓ con el motivo exacto.
prueba("Código esperado 200 (falla a propósito)", () => {
  pm.response.to.have.status(200);
});
