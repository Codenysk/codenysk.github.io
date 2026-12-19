import sharp from "sharp";
import { mkdir, copyFile } from "node:fs/promises";
const out = "static/images";
await mkdir(out, { recursive: true });
for (const [name, file] of Object.entries({
  portrait: "sukh image'",
  dining: "scan4",
  restaurants: "scan1",
  store: "ecommerce1",
  product: "ecommerce5",
})) {
  const image = sharp("src/assets/" + file + ".png");
  const { width, height } = await image.metadata();
  console.log(name, width, height);
  for (const w of [600, 780, name === "portrait" ? 1086 : 1440]) {
    await image
      .clone()
      .resize({ width: w })
      .webp({ quality: 84 })
      .toFile(out + "/" + name + "-" + w + ".webp");
  }
}
for (const [font, dir] of [
  ["anton", "@fontsource/anton"],
  ["manrope", "@fontsource-variable/manrope"],
]) {
  await copyFile(
    "node_modules/" + dir + "/LICENSE",
    "static/" + font + "-license.txt",
  );
}
