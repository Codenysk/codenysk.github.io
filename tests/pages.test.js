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
test("the home page highlights Scan&Dine and keeps ProShop in the archive", () => {
  const home = readFileSync("dist/index.html", "utf8");
  const [selected, more] = home.split("<h3>More projects</h3>");
  assert.match(selected, /<h3>Scan&amp;Dine<\/h3>/);
  assert.match(selected, /In development/);
  assert.doesNotMatch(selected, /ProShop|<video|\.mp4/);
  assert.match(more, /href="\/work\/proshop\/"/);
  assert.match(home, /class="nickname">Sukh<\/span>aranjan/);
});
test("Healthcare keeps its case study URL and links to the current repository", () => {
  const home = readFileSync("dist/index.html", "utf8");
  const study = readFileSync("dist/work/appointment-system/index.html", "utf8");
  const resume = readFileSync("dist/resume/index.html", "utf8");
  const repo =
    "https://github.com/Codenysk/Healthcare-Appointment-Management-System";
  assert.ok(home.includes('href="/work/appointment-system/"'));
  for (const html of [home, study, resume])
    assert.ok(html.includes("Healthcare Appointment Management System"));
  for (const html of [study, resume])
    assert.ok(html.includes('href="' + repo + '"'));
});
test("Scan&Dine intro and product screenshots ship without raw source files", () => {
  const study = readFileSync("dist/work/scan-and-dine/index.html", "utf8");
  const video = study.match(/<video[^>]*>/)[0];
  assert.match(video, /preload="none"/);
  assert.match(video, /controls/);
  assert.doesNotMatch(video, /autoplay/);
  assert.ok(existsSync("dist" + video.match(/poster="([^"]+)"/)[1]));
  for (const [, file] of study.matchAll(/(\/images\/[\w-]+\.webp)/g))
    assert.ok(existsSync("dist" + file), file);
  assert.equal(globSync("dist/**/*.webm").length, 0);
  assert.equal(globSync("dist/**/*.png").length, 0);
});
