import sharp from "sharp";

// Watermark the delivered pixels so saving the image also saves the branding.
export async function watermarkProductImage(input: Buffer): Promise<Buffer> {
  const { data, info } = await sharp(input, { limitInputPixels: 40_000_000 })
    .rotate()
    .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
    .toBuffer({ resolveWithObject: true });
  const fontSize = Math.max(12, Math.round(info.width / 24));
  const label = "EQUINEMATES";
  const marks = [0.3, 0.55, 0.8].map((position) =>
    `<text x="50%" y="${Math.round(info.height * position)}" text-anchor="middle"
      font-family="sans-serif" font-weight="bold" font-size="${fontSize}"
      fill="white" fill-opacity=".48" stroke="#253e32" stroke-opacity=".28"
      stroke-width="1" paint-order="stroke">${label}</text>`
  ).join("");
  const overlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${info.width}" height="${info.height}">${marks}</svg>`);
  return sharp(data).composite([{ input: overlay }]).webp({ quality: 85 }).toBuffer();
}
