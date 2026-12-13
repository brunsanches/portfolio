import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { spawn, execFileSync } from "node:child_process";

let server;
let base;
let html;

before(async () => {
  execFileSync(process.execPath, ["build.mjs"]);
  server = spawn(process.execPath, ["server.mjs"], {
    env: { ...process.env, PORT: "0" },
  });
  base = await new Promise((resolve, reject) => {
    const timeout = setTimeout(
      () => reject(new Error("Server startup timed out")),
      10000,
    );
    server.once("error", reject);
    server.once("exit", (code) => reject(new Error(`Server exited: ${code}`)));
    server.stdout.on("data", (output) => {
      const port = output.toString().match(/porta (\d+)/)?.[1];
      if (port) {
        clearTimeout(timeout);
        resolve(`http://127.0.0.1:${port}`);
      }
    });
  });
  html = await (await fetch(base)).text();
});

after(() => server?.kill());

test("serves a Portuguese portfolio with working internal destinations", async () => {
  const response = await fetch(base);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /text\/html/);
  assert.match(html, /<html lang="pt-BR">/);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1);
  const ids = new Set(
    [...html.matchAll(/id="([^"]+)"/g)].map((match) => match[1]),
  );
  for (const match of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(ids.has(match[1]), `Missing section ${match[1]}`);
  }
});

test("all referenced local files exist and the CV is an actual PDF", async () => {
  const urls = new Set(
    [...html.matchAll(/(?:src|href)="(\.\/[^"#]+)"/g)].map((match) => match[1]),
  );
  for (const url of urls) {
    const response = await fetch(new URL(url, base));
    assert.equal(response.status, 200, `Missing asset: ${url}`);
    assert.ok(
      Number(response.headers.get("content-length")) > 0,
      `Empty asset: ${url}`,
    );
  }
  const response = await fetch(`${base}/assets/bruno-sanches-curriculo.pdf`);
  assert.equal(response.headers.get("content-type"), "application/pdf");
  const bytes = Buffer.from(await response.arrayBuffer());
  assert.equal(bytes.subarray(0, 5).toString(), "%PDF-");
  const css = await (await fetch(`${base}/styles.css`)).text();
  for (const match of css.matchAll(/url\(['"]?(\.\/[^)'" ]+)/g)) {
    assert.equal((await fetch(new URL(match[1], base))).status, 200);
  }
});

test("manifest icons are available without external services", async () => {
  const manifest = await (await fetch(`${base}/site.webmanifest`)).json();
  assert.equal(manifest.lang, "pt-BR");
  for (const icon of manifest.icons) {
    const response = await fetch(new URL(icon.src, base));
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "image/png");
  }
  assert.doesNotMatch(html, /<script[^>]+src="https?:/);
});

test("server supports HEAD and rejects missing paths and writes", async () => {
  const head = await fetch(base, { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");
  assert.equal((await fetch(`${base}/not-a-page`)).status, 404);
  assert.equal((await fetch(base, { method: "POST" })).status, 405);
  assert.equal((await fetch(`${base}/.git/config`)).status, 404);
});
