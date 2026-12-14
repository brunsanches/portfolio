import { cp, mkdir, rm } from "node:fs/promises";
await rm("dist", { recursive: true, force: true });
await mkdir("dist");
for (const file of [
  "index.html",
  "saneducoin.html",
  "eleven-brain.html",
  "gerador-etiquetas.html",
  "erp-barbearia.html",
  "styles.css",
  "case-study.css",
  "eleven-brain.css",
  "project-cases.css",
  "app.js",
  "site.webmanifest",
  "assets",
]) {
  await cp(file, `dist/${file}`, { recursive: true });
}
console.log("Site pronto em dist/");
