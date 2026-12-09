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
const esquema = {
  "type": "object",
  "properties": {
    "id": { "type": "string" },
    "name": { "type": "string" },
    "price": { "type": "number" },
    "in_stock": { "type": "boolean" }
  },
  "required": ["id", "name", "price"]
};
prueba("Código esperado 200 en GET /products/{{productoId}}", () => pm.response.to.have.status(200));
prueba("Producto cumple esquema JSON v5.0.0", () => pm.response.to.have.jsonSchema(esquema));
