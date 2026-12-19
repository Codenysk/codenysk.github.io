import { resolve } from "node:path";
import { globSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { defineConfig } from "vite";
function fallback(file) {
  const pages = new Set(globSync(".site/**/*.html").map((p) => p.slice(5)));
  return (server) => () =>
    server.middlewares.use((req, res, next) => {
      if (
        pages.has(req.url.split("?")[0]) ||
        !req.headers.accept?.includes("text/html")
      )
        return next();
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      res.end(readFileSync(file));
    });
}
export default defineConfig({
  root: ".site",
  appType: "mpa",
  server: { fs: { allow: [".site", "node_modules"].map((p) => resolve(p)) } },
  plugins: [
    {
      name: "portfolio-pages",
      configurePreviewServer: fallback("dist/404.html"),
      configureServer(server) {
        const dirs = ["src", "static", "scripts"].map((p) => resolve(p));
        server.watcher.add(dirs);
        server.watcher.on("change", (file) => {
          if (dirs.some((d) => file.startsWith(d + "/"))) {
            execFileSync(process.execPath, [
              "--import",
              "tsx",
              "scripts/render.jsx",
            ]);
            server.ws.send({ type: "full-reload" });
          }
        });
        return fallback(".site/404.html")(server);
      },
    },
  ],
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    rollupOptions: {
      input: globSync(".site/**/*.html").map((p) => resolve(p)),
    },
  },
});
