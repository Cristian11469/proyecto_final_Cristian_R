// Petición: GET users refresh – token inicial – 200
// Carpeta: 02 Renovación
// Dónde va: pestaña Scripts → After response (Post-response)

const data = (() => { try { return pm.response.json(); } catch (e) { return {}; } })();
pm.test("GET users refresh – token inicial – 200", () => pm.response.to.have.status(200));
pm.test("Trae un access_token nuevo, distinto al anterior", () => {
  pm.expect(data.access_token).to.be.a("string").and.not.empty;
  pm.expect(data.access_token).to.not.equal(pm.environment.get("token"));
});
pm.test("expires_in es un numero mayor que 0", () => pm.expect(data.expires_in).to.be.a("number").and.above(0));
if (pm.response.code === 200) {
  pm.environment.set("tokenAnterior", pm.environment.get("token"));
  pm.environment.set("tokenNuevo", data.access_token);
  pm.environment.set("token", data.access_token);
  pm.environment.set("tokenExpira", Date.now() + data.expires_in * 1000);
}
