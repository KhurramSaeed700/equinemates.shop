import sharp from "sharp";

import { WATERMARK_HEIGHT, WATERMARK_PATH, WATERMARK_WIDTH } from "./watermark-lettering";

// Watermark the delivered pixels so saving the image also saves the branding.
export async function watermarkProductImage(input: Buffer): Promise<Buffer> {
  const { data, info } = await sharp(input, { limitInputPixels: 40_000_000 })
    .rotate()
    .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
    .toBuffer({ resolveWithObject: true });
  const markWidth = info.width * 0.3;
  const scale = markWidth / WATERMARK_WIDTH;
  const markHeight = WATERMARK_HEIGHT * scale;
  const left = info.width - markWidth - info.width * 0.035;
  const top = info.height - markHeight - info.height * 0.035;
  const overlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${info.width}" height="${info.height}">
    <g transform="translate(${left} ${top}) scale(${scale})">
      <path d="${WATERMARK_PATH}" fill="white" fill-opacity=".22"
        stroke="#253e32" stroke-opacity=".12" stroke-width="${0.7 / scale}"
        paint-order="stroke" />
    </g>
  </svg>`);
  return sharp(data).composite([{ input: overlay }]).webp({ quality: 85 }).toBuffer();
}
