import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const dir = path.resolve("src/assets");
for (const file of fs.readdirSync(dir)) {
  if (!/^cover-.*\.(png|jpg)$/i.test(file)) continue;
  const full = path.join(dir, file);
  const before = fs.statSync(full).size;
  if (before <= 500 * 1024) continue;
  await sharp(full)
    .resize(800, 800, { fit: "cover" })
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(full + ".tmp");
  fs.renameSync(full + ".tmp", full.replace(/\.(png|jpg)$/i, ".jpg"));
  if (/\.png$/i.test(file)) fs.unlinkSync(full);
  console.log(`${file}: ${(before / 1024).toFixed(0)}KB -> ${(fs.statSync(full.replace(/\.(png|jpg)$/i, ".jpg")).size / 1024).toFixed(0)}KB`);
}