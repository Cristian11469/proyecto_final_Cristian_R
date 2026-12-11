const data = (() => { try { return pm.response.json(); } catch (e) { return {}; } })();
pm.test("POST users login – usuario común – 200", () => pm.response.to.have.status(200));
pm.test("Trae access_token válido", () => {
  pm.expect(data.access_token).to.be.a("string").and.not.empty;
});
if (pm.response.code === 200 && data.access_token) {
  pm.environment.set("token", data.access_token);
  pm.environment.set("accessToken", data.access_token);
  pm.environment.set("tokenUser", data.access_token);
}
