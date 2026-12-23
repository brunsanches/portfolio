import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";

const pages = [
  "index.html",
  "saneducoin.html",
  "eleven-brain.html",
  "gerador-etiquetas.html",
  "classificacao-boletos.html",
  "erp-barbearia.html",
  "dashboard-power-bi.html",
];

await rm("dist", { recursive: true, force: true });
await mkdir("dist/v2", { recursive: true });
for (const file of [
  ...pages,
  "styles.css",
  "case-study.css",
  "eleven-brain.css",
  "project-cases.css",
  "app.js",
  "motion.css",
  "motion.js",
  "site.webmanifest",
  "assets",
]) {
  await cp(file, `dist/${file}`, { recursive: true });
}

for (const page of pages) {
  const html = await readFile(page, "utf8");
  const mirror = html.replace(
    /\b(href|src|poster)="\.\/([^"#]+)"/g,
    (original, attribute, file) => {
      if (pages.includes(file)) return original;
      return `${attribute}="../${file}"`;
    },
  );
  await writeFile(`dist/v2/${page}`, mirror);
}

console.log("Site pronto em dist/");
