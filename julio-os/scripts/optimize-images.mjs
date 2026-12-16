import sharp from "sharp";
import { stat } from "node:fs/promises";

const images = [
  "public/images/simple/lighthouse.png",
  "public/images/about/lighthouse.png",
  "public/images/simple/coast.png",
  "public/wallpapers/galicia-day.png",
  "src/content/projects/julio-os/images/01-desktop.png",
];

let originalTotal = 0;
let optimizedTotal = 0;

for (const image of images) {
  const output = image.replace(/\.png$/, ".webp");

  const original = await stat(image);

  const result = await sharp(image)
    .webp({
      quality: 88,
      effort: 6,
    })
    .toFile(output);

  originalTotal += original.size;
  optimizedTotal += result.size;

  const saving = ((1 - result.size / original.size) * 100).toFixed(1);

  console.log(`${image} → ${saving}% de reducción`);
}

console.log(`Original: ${(originalTotal / 1024 / 1024).toFixed(2)} MB`);

console.log(`Optimizado: ${(optimizedTotal / 1024 / 1024).toFixed(2)} MB`);
