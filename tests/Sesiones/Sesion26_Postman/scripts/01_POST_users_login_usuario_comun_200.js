// Petición: POST users login – usuario común – 200
// Carpeta: 00 Login por rol
// Dónde va: pestaña Scripts → After response (Post-response)

const data = (() => { try { return pm.response.json(); } catch (e) { return {}; } })();
const jwtPayload = (t) => { try { return JSON.parse(atob(t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))); } catch (e) { return {}; } };
pm.test("POST users login – usuario común – 200", () => pm.response.to.have.status(200));
pm.test("Trae access_token (JWT de 3 partes)", () => {
  pm.expect(data.access_token).to.be.a("string").and.not.empty;
  pm.expect(data.access_token.split(".")).to.have.lengthOf(3);
});
pm.test("expires_in es un numero mayor que 0", () => pm.expect(data.expires_in).to.be.a("number").and.above(0));
const payload = jwtPayload(data.access_token || "");
pm.test("El token trae iat y exp (exp posterior a iat)", () => {
  pm.expect(payload).to.have.property("exp");
  pm.expect(payload.exp).to.be.above(payload.iat);
});
pm.test("El rol dentro del token es user", () => pm.expect(payload.role).to.eql("user"));
if (pm.response.code === 200) {
  pm.environment.set("tokenUser", data.access_token);
  console.log("rol:", payload.role, "| vida (min):", (payload.exp - payload.iat) / 60);
}
