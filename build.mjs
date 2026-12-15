import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";

const pages = [
  "index.html",
  "saneducoin.html",
  "eleven-brain.html",
  "gerador-etiquetas.html",
  "erp-barbearia.html",
];

await rm("dist", { recursive: true, force: true });
await mkdir("dist");
for (const file of [
  ...pages,
  "styles.css",
  "case-study.css",
  "eleven-brain.css",
  "project-cases.css",
  "app.js",
  "site.webmanifest",
  "assets",
  "v2",
]) {
  await cp(file, `dist/${file}`, { recursive: true });
}

for (const page of pages) {
  const html = await readFile(page, "utf8");
  const enhanced = html
    .replace(/\b(href|src)="\.\/([^"#]+)"/g, (original, attribute, file) => {
      if (pages.includes(file)) return original;
      return `${attribute}="../${file}"`;
    })
    .replace(
      "  </head>",
      '    <link rel="stylesheet" href="./motion.css" />\n' +
        '    <script src="./motion.js" defer></script>\n' +
        "  </head>",
    );
  await writeFile(`dist/v2/${page}`, enhanced);
}

console.log("Site pronto em dist/");
