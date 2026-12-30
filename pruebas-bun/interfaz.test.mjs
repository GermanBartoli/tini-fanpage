import test from "node:test";
import assert from "node:assert/strict";
import { idPublicacion, medioOriginal, mediosDePublicacion } from "../public/medios.js";
test("Reconoce identificadores de publicaciones y descarta dominios ajenos", () => {
  for (const host of ["www.twitter.com", "mobile.x.com", "fixupx.com", "fxtwitter.com"])
    assert.equal(
      idPublicacion(new URL("https://" + host + "/ejemplo/status/1234/photo/1")),
      "1234",
    );
  assert.equal(idPublicacion(new URL("https://x.com.ejemplo.invalid/ejemplo/status/123")), null);
  assert.equal(idPublicacion(new URL("https://x.com/ejemplo")), null);
});
test("Conserva el original y elimina medios repetidos", () => {
  const url = "https://pbs.twimg.com/media/foto_1.png";
  const video = "https://video.twimg.com/video.mp4";
  assert.deepEqual(
    mediosDePublicacion({
      media: { photos: [{ url }, { url }], videos: [{ url: video + "?tag=4" }] },
    }),
    ["https://pbs.twimg.com/media/foto_1?format=png&name=orig", video],
  );
  assert.deepEqual(mediosDePublicacion(null), []);
  assert.equal(
    medioOriginal("https://pbs.twimg.com/media/x?format=webp"),
    "https://pbs.twimg.com/media/x?format=webp&name=orig",
  );
  assert.equal(
    medioOriginal("https://pbs.twimg.com/media/x"),
    "https://pbs.twimg.com/media/x?format=jpg&name=orig",
  );
  for (const x of [
    "mal",
    "http://pbs.twimg.com/media/a.jpg",
    "https://ejemplo.invalid/a.jpg",
    "https://pbs.twimg.com/media/a.svg",
  ])
    assert.equal(medioOriginal(x), null);
});
