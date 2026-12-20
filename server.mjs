import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, sep, extname } from "node:path";

const root = resolve("dist");
const port = Number(process.env.PORT || 3000);
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".mp4": "video/mp4",
  ".vtt": "text/vtt; charset=utf-8",
  ".ttf": "font/ttf",
  ".pdf": "application/pdf",
  ".webmanifest": "application/manifest+json",
};

http
  .createServer(async (request, response) => {
    response.setHeader("X-Content-Type-Options", "nosniff");
    response.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    response.setHeader(
      "Content-Security-Policy",
      "default-src 'self'; style-src 'self'; script-src 'self' https://gc.zgo.at; font-src 'self'; img-src 'self' https://brunoportfolio.goatcounter.com; connect-src 'self' https://brunoportfolio.goatcounter.com; object-src 'none'; base-uri 'self'",
    );
    if (!["GET", "HEAD"].includes(request.method)) {
      response.writeHead(405, { Allow: "GET, HEAD" }).end("Method not allowed");
      return;
    }
    try {
      const pathname = decodeURIComponent(
        new URL(request.url, "http://localhost").pathname,
      );
      const file = resolve(
        root,
        `.${pathname.endsWith("/") ? `${pathname}index.html` : pathname}`,
      );
      if (!file.startsWith(root + sep)) {
        response.writeHead(403).end("Forbidden");
        return;
      }
      if (!(await stat(file)).isFile()) throw new Error("Not a file");
      const content = await readFile(file);
      const contentType = mime[extname(file)] || "application/octet-stream";
      const range = request.headers.range;
      if (range) {
        const match = /^bytes=(\d*)-(\d*)$/.exec(range);
        if (!match || (!match[1] && !match[2])) {
          response
            .writeHead(416, { "Content-Range": `bytes */${content.length}` })
            .end();
          return;
        }
        let start;
        let end;
        if (!match[1]) {
          const suffix = Number(match[2]);
          if (suffix === 0) {
            response
              .writeHead(416, { "Content-Range": `bytes */${content.length}` })
              .end();
            return;
          }
          start = Math.max(0, content.length - suffix);
          end = content.length - 1;
        } else {
          start = Number(match[1]);
          end = match[2]
            ? Math.min(Number(match[2]), content.length - 1)
            : content.length - 1;
        }
        if (start >= content.length || start > end) {
          response
            .writeHead(416, { "Content-Range": `bytes */${content.length}` })
            .end();
          return;
        }
        const chunk = content.subarray(start, end + 1);
        response.writeHead(206, {
          "Content-Type": contentType,
          "Content-Length": chunk.length,
          "Content-Range": `bytes ${start}-${end}/${content.length}`,
          "Accept-Ranges": "bytes",
          "Cache-Control": "no-cache",
        });
        response.end(request.method === "HEAD" ? undefined : chunk);
        return;
      }
      response.writeHead(200, {
        "Content-Type": contentType,
        "Content-Length": content.length,
        "Accept-Ranges": "bytes",
        "Cache-Control": "no-cache",
      });
      response.end(request.method === "HEAD" ? undefined : content);
    } catch {
      response
        .writeHead(404, { "Content-Type": "text/plain; charset=utf-8" })
        .end("Página não encontrada. Volte ao início.");
    }
  })
  .listen(port, "0.0.0.0", function () {
    console.log(`Portfolio disponível na porta ${this.address().port}`);
  });
