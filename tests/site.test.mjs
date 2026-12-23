import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { spawn, execFileSync } from "node:child_process";

let server;
let base;
let html;
const pages = new Map();
const caseStudies = [
  "saneducoin.html",
  "eleven-brain.html",
  "gerador-etiquetas.html",
  "classificacao-boletos.html",
  "erp-barbearia.html",
  "dashboard-power-bi.html",
];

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
  pages.set("/", html);
  for (const file of caseStudies) {
    const path = `/${file}`;
    const story = await fetch(base + path);
    assert.equal(story.status, 200, `Missing case study: ${path}`);
    assert.match(story.headers.get("content-type"), /text\/html/);
    pages.set(path, await story.text());
  }
});

after(() => server?.kill());

test("serves a Portuguese portfolio with working internal destinations", async () => {
  const response = await fetch(base);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /text\/html/);
  for (const [path, document] of pages) {
    assert.match(document, /<html lang="pt-BR">/);
    assert.equal([...document.matchAll(/<h1\b/g)].length, 1, path);
    for (const match of document.matchAll(/href="((?:#|\.\/)[^"]+)"/g)) {
      const target = new URL(match[1], base + path);
      if (!target.hash) continue;
      const targetPath =
        target.pathname === "/index.html" ? "/" : target.pathname;
      const targetDocument = pages.get(targetPath);
      assert.ok(targetDocument, `Unknown destination page: ${targetPath}`);
      const ids = new Set(
        [...targetDocument.matchAll(/id="([^"]+)"/g)].map((id) => id[1]),
      );
      assert.ok(
        ids.has(target.hash.slice(1)),
        `Missing destination: ${match[1]} from ${path}`,
      );
    }
  }
});

test("all referenced local files exist and the CV is an actual PDF", async () => {
  const urls = new Set(
    [...pages.values()].flatMap((document) =>
      [...document.matchAll(/(?:src|href|poster)="(\.\/[^"#]+)"/g)].map(
        (match) => match[1],
      ),
    ),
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
  for (const document of pages.values())
    assert.doesNotMatch(document, /<script[^>]+src="https?:/);
});

test("case studies are linked from the portfolio and return to it", () => {
  const returnSection = new Map([
    ["gerador-etiquetas.html", "automacoes"],
    ["classificacao-boletos.html", "automacoes"],
  ]);
  for (const path of caseStudies) {
    assert.ok(html.includes(`href="./${path}"`));
    const section = returnSection.get(path) || "projetos";
    assert.match(
      pages.get(`/${path}`),
      new RegExp(`href="\\./index\\.html#${section}"`),
    );
  }
});

test("automations section lists all three cards and serves video assets", async () => {
  const section = html.match(/<section\s+id="automacoes"[\s\S]+?<\/section>/)?.[0];
  assert.ok(section, "Missing #automacoes section");
  assert.equal([...section.matchAll(/<article class="project-card">/g)].length, 3);
  assert.ok(section.includes("Anexos do Outlook para o OneDrive"));
  assert.ok(section.includes("Gerador de etiquetas em PDF"));
  assert.ok(
    section.includes("Classificação de boletos em PDF por regras e pontuação"),
  );
  assert.doesNotMatch(section, /V\.tal|AI Builder/i);
  const video = await fetch(`${base}/assets/power-automate-anexos.mp4`, {
    method: "HEAD",
  });
  assert.equal(video.status, 200);
  assert.equal(video.headers.get("content-type"), "video/mp4");
  assert.equal(video.headers.get("accept-ranges"), "bytes");
  const totalBytes = Number(video.headers.get("content-length"));
  const partial = await fetch(`${base}/assets/power-automate-anexos.mp4`, {
    headers: { Range: "Bytes=0-1" },
  });
  assert.equal(partial.status, 206);
  assert.equal(partial.headers.get("content-range"), `bytes 0-1/${totalBytes}`);
  assert.equal((await partial.arrayBuffer()).byteLength, 2);
  const multiRange = await fetch(`${base}/assets/power-automate-anexos.mp4`, {
    method: "HEAD",
    headers: { Range: "bytes=0-1, 2-3" },
  });
  assert.equal(multiRange.status, 200);
  const invalidRange = await fetch(`${base}/assets/power-automate-anexos.mp4`, {
    headers: { Range: `bytes=${totalBytes + 10}-` },
  });
  assert.equal(invalidRange.status, 416);
  const captions = await fetch(`${base}/assets/power-automate-anexos.vtt`);
  assert.equal(captions.status, 200);
  assert.match(captions.headers.get("content-type"), /text\/vtt/);
  assert.match(await captions.text(), /^WEBVTT/);
  const boletosPage = pages.get("/classificacao-boletos.html");
  assert.ok(boletosPage, "Missing /classificacao-boletos.html");
  assert.doesNotMatch(boletosPage, /V\.tal|AI Builder/i);
  const boletosVideo = await fetch(`${base}/assets/fluxo-boletos.mp4`, {
    method: "HEAD",
  });
  assert.equal(boletosVideo.status, 200);
  assert.equal(boletosVideo.headers.get("content-type"), "video/mp4");
  for (const [path, document] of pages) {
    assert.doesNotMatch(document, /[—–~]/, `Unexpected dash or tilde in ${path}`);
  }
});

test("GoatCounter is loaded once on all pages and their v2 mirrors", async () => {
  const snippet =
    '<script data-goatcounter="https://brunoportfolio.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>';
  for (const [path, original] of pages) {
    assert.equal(original.split(snippet).length - 1, 1, path);
    const v2Path = `/v2${path}`;
    const response = await fetch(base + v2Path);
    assert.equal(response.status, 200, v2Path);
    assert.equal((await response.text()).split(snippet).length - 1, 1, v2Path);
  }
});

test("the server allows only the required GoatCounter origins in its CSP", async () => {
  const response = await fetch(base);
  const directives = response.headers.get("content-security-policy").split("; ");
  assert.deepEqual(
    directives.filter((directive) => /^(script|img|connect)-src /.test(directive)),
    [
      "script-src 'self' https://gc.zgo.at",
      "img-src 'self' https://brunoportfolio.goatcounter.com",
      "connect-src 'self' https://brunoportfolio.goatcounter.com",
    ],
  );
});

test("the portfolio and its v2 mirror share motion assets under /portfolio/", async () => {
  const mount = "/portfolio";
  const urls = new Set();
  for (const [path, original] of pages) {
    assert.match(original, /<link rel="stylesheet" href="\.\/motion\.css" \/>/);
    assert.match(original, /<script src="\.\/motion\.js" defer><\/script>/);
    const v2Path = `/v2${path}`;
    const response = await fetch(base + v2Path);
    assert.equal(response.status, 200, v2Path);
    assert.match(response.headers.get("content-type"), /text\/html/);
    const document = await response.text();
    assert.match(document, /<link rel="stylesheet" href="\.\.\/motion\.css" \/>/);
    assert.match(document, /<script src="\.\.\/motion\.js" defer><\/script>/);
    assert.equal(
      document.replace(/\b(href|src|poster)="\.\.\//g, '$1="./'),
      original,
      v2Path,
    );
    for (const [, href] of document.matchAll(
      /(?:href|src|poster)="((?:#|\.\.?\/)[^"]+)"/g,
    )) {
      const target = new URL(href, base + mount + v2Path);
      assert.ok(target.pathname.startsWith(`${mount}/`), href);
      if (target.pathname.endsWith(".html")) {
        assert.ok(target.pathname.startsWith(`${mount}/v2/`), href);
      }
      urls.add(target.href.slice((base + mount).length));
    }
  }
  for (const url of urls) {
    const response = await fetch(base + url);
    assert.equal(response.status, 200, url);
    const fragment = new URL(base + url).hash.slice(1);
    if (fragment) {
      const document = await response.text();
      const ids = [...document.matchAll(/id="([^"]+)"/g)].map((match) => match[1]);
      assert.ok(ids.includes(fragment), url);
    }
  }
});

test("company names link to their official sites in new tabs", () => {
  const destinations = new Map([
    ["V.tal", "https://vtal.com/"],
    ["Academia Gaviões", "https://www.academiagavioes.com.br/"],
    ["Sekai Distribuidora", "https://sekaidistribuidora.com.br/"],
    ["Sekai", "https://sekaidistribuidora.com.br/"],
  ]);
  const expectedNames = [
    [html, ["V.tal", "Academia Gaviões", "Sekai Distribuidora", "Sekai"]],
    [pages.get("/gerador-etiquetas.html"), ["Sekai"]],
  ];
  for (const [document, names] of expectedNames) {
    const linkedNames = new Set();
    for (const [, attributes, name] of document.matchAll(
      /<a\b([^>]*)>([^<]+)<\/a/g,
    )) {
      const company = name.trim();
      if (!destinations.has(company)) continue;
      assert.ok(
        attributes.includes(`href="${destinations.get(company)}"`),
        company,
      );
      assert.match(attributes, /\btarget="_blank"/, company);
      const rel = attributes.match(/\brel="([^"]+)"/)?.[1].split(/\s+/);
      assert.ok(
        rel?.includes("noopener") && rel.includes("noreferrer"),
        company,
      );
      linkedNames.add(company);
    }
    for (const name of names) assert.ok(linkedNames.has(name), name);
  }
});

test("contact section keeps all contact links together", () => {
  const contact = html.match(/<section\s+id="contato"[\s\S]+?<\/section>/)?.[0];
  assert.ok(contact);
  const actions = contact.match(
    /<div class="contact-actions">([\s\S]+?<\/div>)\s*<\/div>/,
  )?.[1];
  assert.ok(actions);
  assert.deepEqual(
    [...actions.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map((match) => match[1]),
    [
      "https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=brunosanchesportfolio%40gmail.com",
      "mailto:brunosanchesportfolio@gmail.com",
      "mailto:brunosanchesportfolio@gmail.com",
      "https://www.linkedin.com/in/bruno-dos-santos-sanches",
      "https://github.com/brunsanches",
    ],
  );
});

test("both boletos case-study versions use the professional email in both contact buttons", async () => {
  for (const path of ["/classificacao-boletos.html", "/v2/classificacao-boletos.html"]) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200);
    const document = await response.text();
    const contact = document.match(/<section class="case-contact"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(contact, path);
    assert.deepEqual(
      [...contact.matchAll(/href="([^"]+)"/g)].slice(0, 2).map((match) => match[1]),
      [
        "https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=brunosanchesportfolio%40gmail.com",
        "mailto:brunosanchesportfolio@gmail.com",
      ],
    );
  }
});

test("both portfolio versions offer the visual and ATS resumes and state the annual estimate", async () => {
  for (const path of ["/", "/v2/"]) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200);
    const document = await response.text();
    for (const [file, label] of [
      ["bruno-sanches-curriculo.pdf", "Currículo visual (PDF)"],
      ["bruno-sanches-curriculo-ats.pdf", "Currículo ATS (PDF)"],
    ]) {
      const link = [...document.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>\s*([^<]+)/g)]
        .find(([, href, title]) => href.endsWith(file) && title.trim() === label);
      assert.ok(link, `${path}: ${label}`);
      const pdf = await fetch(new URL(link[1], base + path));
      assert.equal(pdf.status, 200);
      assert.equal(pdf.headers.get("content-type"), "application/pdf");
    }
    assert.match(document, /20 anexos por dia, 1 minuto por anexo e 220 dias úteis,\s+a tarefa manual consumiria cerca de 73 horas por ano\./);
  }
});

test("server supports HEAD and rejects missing paths and writes", async () => {
  const head = await fetch(base, { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");
  assert.equal((await fetch(`${base}/not-a-page`)).status, 404);
  assert.equal((await fetch(base, { method: "POST" })).status, 405);
  assert.equal((await fetch(`${base}/.git/config`)).status, 404);
});
