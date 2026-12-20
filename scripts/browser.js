import { chromium } from "playwright-core";
import { preview } from "vite";
import { createRequire } from "node:module";
import assert from "node:assert/strict";
import { projects } from "../src/data/projects.js";
import { mkdir } from "node:fs/promises";

const browser = await chromium.launch({ channel: "chrome" });
const server = await preview({ preview: { host: "127.0.0.1" } });
const baseURL = server.resolvedUrls.local[0];

async function exportMedia() {
  const page = await browser.newPage({
    baseURL,
    reducedMotion: "reduce",
    viewport: { width: 1200, height: 630 },
  });
  await page.goto("/resume/");
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: "static/Sukharanjan-Jana.pdf",
    preferCSSPageSize: true,
    tagged: true,
  });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({
    content:
      "header,.actions,.folio{display:none}.cover{min-height:0;padding:44px 0}.portrait{height:542px}.intro{padding-bottom:20px}",
  });
  await page.screenshot({ path: "static/cover.jpg", quality: 89 });
}
async function checkPages() {
  const out = "dist-checks";
  await mkdir(out, { recursive: true });
  const page = await browser.newPage({ baseURL, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("response", (r) => {
    if (r.status() >= 400 && !r.url().endsWith("/missing/"))
      errors.push(r.url());
  });
  for (const path of [
    "/",
    "/resume/",
    ...projects.map((p) => "/work/" + p.slug + "/"),
    "/missing/",
  ]) {
    const response = await page.goto(path);
    assert.equal(response.status(), path === "/missing/" ? 404 : 200);
    await page.evaluate(() => document.fonts.ready);
    await page.addScriptTag({
      path: createRequire(import.meta.url).resolve("axe-core/axe.min.js"),
    });
    for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({
        width,
        height: width === 768 ? 1024 : width === 1920 ? 1080 : 900,
      });
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        path + " overflow at " + width,
      );
      if ([390, 768, 1440].includes(width)) {
        // Full-page screenshots alone don't trigger native lazy loading below the fold.
        const screen = page.locator(".screens figure:visible img");
        if (await screen.count()) {
          await screen.scrollIntoViewIfNeeded();
          await screen.evaluate((img) => img.decode());
          await page.evaluate(() => window.scrollTo(0, 0));
        }
        const report = await page.evaluate(async () =>
          (await window.axe.run()).violations.map((v) => [
            v.id,
            v.nodes.map((n) => n.target),
          ]),
        );
        if (report.length) errors.push([path, width, report]);
        await page.screenshot({
          path: out + "/" + path.replaceAll("/", "-") + width + ".png",
          fullPage: true,
        });
      }
    }
    console.log(path, "checked");
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const color = (selector) =>
    page.locator(selector).evaluate((el) => getComputedStyle(el).color);
  const original = await color(".brand");
  await page.hover(".brand");
  assert.notEqual(await color(".brand"), original);
  await page.hover(".cover h1 > span:last-child");
  assert.notEqual(await color(".nickname"), original);
  assert.equal(await color(".cover h1 > span:first-child"), original);
  assert.equal(await color(".cover h1 > span:last-child"), original);
  await page.click("#toggle");
  await page.keyboard.press("Escape");
  assert.ok(await page.isHidden("#links"));
  await page.click("#toggle");
  await page.click('#links a[href="/#work"]');
  await page.waitForURL("**/#work");
  assert.ok(Math.abs((await page.locator("#work").boundingBox()).y - 74) < 2);
  await page.locator(".feature").first().click();
  await page.locator(".flow summary").first().press("Enter");
  assert.ok(await page.isVisible(".flow details[open] p"));
  assert.equal(
    await page.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .some((entry) => entry.name.endsWith(".mp4")),
    ),
    false,
  );
  await page.locator("video").evaluate((video) => video.play());
  await page.waitForFunction(
    () => document.querySelector("video").currentTime > 0,
  );
  await page.locator("video").evaluate((video) => video.pause());
  const radios = page.getByRole("radio");
  await radios.first().focus();
  for (const image of ["tables", "menu", "restaurants", "hours"]) {
    const current = page.locator(".screens figure:visible img");
    assert.match(
      await current.getAttribute("src"),
      new RegExp("/" + image + "-"),
    );
    await current.scrollIntoViewIfNeeded();
    await current.evaluate((img) => img.decode());
    await page.keyboard.press("ArrowDown");
  }
  await page.goto("/resume/");
  const download = page.waitForEvent("download");
  await page.click("[download]");
  assert.equal((await download).suggestedFilename(), "Sukharanjan-Jana.pdf");
  const plain = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await plain.goto("/");
  assert.ok(await plain.isVisible("h1"));
  await plain.click("a.feature");
  assert.ok(await plain.isVisible(".flow"));
  await plain.goto("/work/appointment-system/");
  const slots = plain.getByRole("radiogroup");
  const change = slots.locator(".calendar:visible .selected-time span");
  await slots.getByRole("radio").first().focus();
  for (const transition of [
    "Available → Pending",
    "Pending → Booked",
    "Pending → Available",
    "Available → Unavailable",
  ]) {
    assert.equal(await change.innerText(), transition);
    await plain.keyboard.press("ArrowDown");
  }
  await plain.setViewportSize({ width: 320, height: 700 });
  await slots.getByText("Doctor schedules a break").click();
  assert.equal(await change.innerText(), "Available → Unavailable");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.locator(".intro a").first().click();
  await page.waitForFunction(
    () =>
      Math.abs(
        document.querySelector("#work").getBoundingClientRect().top - 74,
      ) < 2,
  );
  assert.deepEqual(errors, []);
}
try {
  if (process.argv.includes("--export")) await exportMedia();
  else await checkPages();
} finally {
  await browser.close();
  await server.close();
}
