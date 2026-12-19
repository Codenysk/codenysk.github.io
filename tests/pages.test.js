import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, globSync } from "node:fs";
import { projects } from "../src/data/projects.js";

const pages = globSync("dist/**/*.html");
test("static routes and metadata", () => {
  assert.equal(pages.length, projects.length + 3);
  const titles = new Set();
  for (const file of pages) {
    const html = readFileSync(file, "utf8");
    assert.equal(html.match(/<h1>/g)?.length, 1, file);
    const title = html.match(/<title>(.*?)<\/title>/)[1];
    assert.ok(!titles.has(title));
    titles.add(title);
    assert.match(html, /name="description"/);
    if (!file.endsWith("404.html"))
      JSON.parse(html.match(/application\/ld\+json">(.*?)<\/script>/)[1]);
  }
});
test("all internal links, fragments and media resolve", () => {
  for (const file of pages) {
    const html = readFileSync(file, "utf8");
    for (const [, link] of html.matchAll(
      /(?:href|src|property="og:image" content)="([/#][^"]*)"/g,
    )) {
      const [url, fragment] = link.split("#");
      const target = url
        ? "dist" + url + (url.endsWith("/") ? "index.html" : "")
        : file;
      assert.ok(existsSync(target), target);
      if (fragment)
        assert.ok(
          readFileSync(target, "utf8").includes('id="' + fragment + '"'),
          link,
        );
    }
  }
});
test("only the public résumé is packaged", () => {
  assert.deepEqual(globSync("dist/**/*.pdf"), ["dist/Sukharanjan-Jana.pdf"]);
  assert.ok(
    readFileSync("dist/Sukharanjan-Jana.pdf").toString().startsWith("%PDF"),
  );
});
test("discovery metadata uses the configured origin consistently", () => {
  const html = readFileSync("dist/index.html", "utf8");
  const sitemap = existsSync("dist/sitemap.xml");
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(Boolean(canonical), sitemap);
  const robots = readFileSync("dist/robots.txt", "utf8");
  if (!canonical) {
    assert.ok(!robots.includes("Sitemap:"));
    return;
  }
  assert.ok(robots.includes(canonical + "sitemap.xml"));
  const xml = readFileSync("dist/sitemap.xml", "utf8");
  for (const file of pages) {
    if (file.endsWith("404.html")) continue;
    const path = file.slice("dist/".length, -"index.html".length);
    assert.ok(xml.includes("<loc>" + canonical + path + "</loc>"));
  }
});
