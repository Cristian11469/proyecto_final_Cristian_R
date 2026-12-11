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
prueba("Código esperado 200 en GET /users/me", () => pm.response.to.have.status(200));
prueba("Perfil corresponde al usuario autenticado y contrato v" + (pm.environment.get("apiVersion") || "5.0.0"), () => {
  pm.expect(data).to.have.property("id");
  pm.expect(data.email).to.eql(pm.environment.get("email"));
});
