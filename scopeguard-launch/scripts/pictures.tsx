/** Saves the drawings from `components/art.tsx` as pictures, for emails and the PDF. Run `npm run pictures` after changing a drawing. */
import { mkdir } from "node:fs/promises";
import { renderToStaticMarkup } from "react-dom/server";
import sharp from "sharp";
import { LogoMark, Portrait, Scene, SCENE_NAMES } from "../components/art";
import { PICTURES, pictureName } from "../lib/pictures";

const SHARP_ON_PHONES = 2; // Pixels for each CSS pixel
async function save(name: string, drawing: React.ReactElement, height: number) {
  const svg = renderToStaticMarkup(drawing);
  const [, w, h] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/)!.map(Number);
  const size = { width: Math.round((w / h) * height * SHARP_ON_PHONES), height: height * SHARP_ON_PHONES };
  await sharp(Buffer.from(svg.replace("<svg", `<svg xmlns="http://www.w3.org/2000/svg" width="${size.width}" height="${size.height}"`))).png({ compressionLevel: 9 }).toFile(`${PICTURES}/${name}.png`);
}

async function main() {
  await mkdir(PICTURES, { recursive: true });
  await save("logo", <LogoMark />, 28);
  await save("designer", <Portrait of="designer" />, 40);
  for (const name of SCENE_NAMES) for (const on of ["brand", "blush"] as const) await save(pictureName(name, on), <Scene name={name} on={on} />, 120);
}
void main();
