import sharp from "sharp";
import fs from "fs";
import path from "path";

export const cropImage = async (
  inputPath,
  maxWidth = 450,
  maxHeight = 350
) => {
  const dir = path.dirname(inputPath);
  const ext = path.extname(inputPath).toLowerCase();
  const base = path.basename(inputPath, ext);

  const outputPath = `${dir}/${base}-optimized${ext}`;

  let image = sharp(inputPath).resize({
    width: maxWidth,
    height: maxHeight,
    fit: "inside",              // 👈 keep aspect ratio
    withoutEnlargement: true,   // 👈 no upscaling
  });

  // smart compression by format
  if (ext === ".jpeg" || ext === ".jpg") {
    image = image.jpeg({ quality: 85, mozjpeg: true });
  } else if (ext === ".png") {
    image = image.png({ compressionLevel: 8 });
  } else if (ext === ".webp") {
    image = image.webp({ quality: 85 });
  }

  await image.toFile(outputPath);

  fs.unlinkSync(inputPath); // remove original
  return outputPath;
};
