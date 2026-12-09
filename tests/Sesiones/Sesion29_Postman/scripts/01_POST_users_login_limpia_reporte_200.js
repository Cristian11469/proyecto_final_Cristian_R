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
prueba("Código esperado 200 en login", () => pm.response.to.have.status(200));
prueba("Token JWT recibido y guardado", () => {
  pm.expect(data.access_token).to.be.a("string").and.not.empty;
  pm.expect(data.access_token.split(".")).to.have.lengthOf(3);
});
if (pm.response.code === 200 && data.access_token) {
  pm.environment.set("token", data.access_token);
  pm.environment.set("accessToken", data.access_token);
  pm.environment.set("tokenUser", data.access_token);
}
