// Muestra el contenido acumulado en reporteS29 usando Postman Visualizer (pestaña Visualization)
const rep = pm.environment.get("reporteS29") || "";
const lineas = rep.trim() ? rep.trim().split("\n") : [];
const pasaron = lineas.filter(l => l.startsWith("PASÓ:")).length;
const fallaron = lineas.filter(l => l.startsWith("FALLÓ:")).length;
const total = pasaron + fallaron;
const textoFinal = total === 0
  ? "El reporte está vacío. Ejecuta primero la colección completa con Run collection."
  : `# Reporte de ejecución – Suite de API (S29)\nFecha: 4-dic-2026\nAPI: Toolshop · versión del contrato: ${pm.environment.get("apiVersion") || "5.0.0"}\nResultado: ${total} pruebas, ${pasaron} pasaron, ${fallaron} fallaron\n\n## Detalle\n${rep}`;
const template = `
  <div style="font-family: monospace; padding: 16px; background: #1e1e1e; color: #f3f3f3; border-radius: 6px;">
    <h3 style="margin-top:0; color:#4fc3f7;">Reporte de Ejecución – S29 (Copia este bloque para reporte-S29.md)</h3>
    <pre style="white-space: pre-wrap; user-select: all; background:#111; padding:12px; border:1px solid #333;">{{contenido}}</pre>
  </div>
`;
pm.visualizer.set(template, { contenido: textoFinal });
console.log(textoFinal);

pm.test("Reporte generado y renderizado en Visualization", () => {
  pm.response.to.have.status(200);
  pm.expect(total).to.be.above(0);
});
