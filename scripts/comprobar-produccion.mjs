import assert from "node:assert/strict";

async function consultar(url) {
  return fetch(url, { redirect: "manual", signal: AbortSignal.timeout(15000) });
}

const url = "https://tini-fanpage.bartoligerman497.workers.dev";
const portada = await consultar(url + "/");
assert.equal(portada.status, 200);
const edicion = await consultar(url + "/api/edicion");
assert.equal(edicion.status, 401, "La edición debe exigir credenciales");
