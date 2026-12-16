import sharp from "sharp";

import { WATERMARK_HEIGHT, WATERMARK_PATH, WATERMARK_WIDTH } from "./watermark-lettering";

// Watermark the delivered pixels so saving the image also saves the branding.
export async function watermarkProductImage(input: Buffer): Promise<Buffer> {
  const { data, info } = await sharp(input, { limitInputPixels: 40_000_000 })
    .rotate()
    .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
    .toBuffer({ resolveWithObject: true });
  const markWidth = info.width * 0.48;
  const scale = markWidth / WATERMARK_WIDTH;
  const markHeight = WATERMARK_HEIGHT * scale;
  const left = (info.width - markWidth) / 2;
  const marks = [0.3, 0.55, 0.8].map((position) =>
    `<g transform="translate(${left} ${info.height * position - markHeight / 2}) scale(${scale})">
      <path d="${WATERMARK_PATH}" fill="white" fill-opacity=".48"
        stroke="#253e32" stroke-opacity=".28" stroke-width="${1 / scale}"
        paint-order="stroke" />
    </g>`
  ).join("");
  const overlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${info.width}" height="${info.height}">${marks}</svg>`);
  return sharp(data).composite([{ input: overlay }]).webp({ quality: 85 }).toBuffer();
}
