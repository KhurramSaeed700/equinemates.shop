import { isMissingProductImageSrc } from "@/lib/image-utils";

/** Placeholder listings must not be offered for sale or counted as stocked collections. */
export function isPlaceholderProduct(product: { name: string; images: string[] }): boolean {
  return /^(Heritage .+ Edition|Performance .+ Series|Premier .+ Collection)$/i.test(product.name)
    || product.images.length === 0
    || product.images.some((image) => isMissingProductImageSrc(image)
      || /coming[\s_-]*soon/i.test(decodeImageSource(image))
      || /^\/products\/[^/]+\.svg(?:\?.*)?$/i.test(image));
}

function decodeImageSource(source: string): string {
  try { return decodeURIComponent(source); } catch { return source; }
}
