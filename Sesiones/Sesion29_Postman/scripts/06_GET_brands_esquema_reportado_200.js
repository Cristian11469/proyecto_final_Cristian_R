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
const data = (() => { try { return pm.response.json(); } catch (e) { return []; } })();
const esquema = {
  "type": "array",
  "items": {
    "type": "object",
    "properties": {
      "id": { "type": "string" },
      "name": { "type": "string" },
      "slug": { "type": "string" }
    },
    "required": ["id", "name", "slug"]
  }
};
prueba("Código esperado 200 en GET /brands", () => pm.response.to.have.status(200));
prueba("Marcas cumplen esquema JSON y encadena brandId", () => {
  pm.response.to.have.jsonSchema(esquema);
  if (Array.isArray(data) && data.length > 0) {
    pm.environment.set("brandId", data[0].id);
  }
});
