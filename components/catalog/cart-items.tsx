"use client";

import Link from "next/link";
import { useMemo } from "react";

import { useCatalogProducts } from "@/components/hooks/useCatalogProducts";
import { useCart } from "@/components/providers/cart-provider";
import { useCurrency } from "@/components/providers/currency-provider";
import { ProductMedia } from "@/components/ui/product-media";
import { getProductImageSrc } from "@/lib/image-utils";
import type { CartItem } from "@/lib/types";

import styles from "./cart-content.module.css";

export function useCartLines(items: CartItem[], enabled: boolean) {
  const { formatFromUsd } = useCurrency();
  const cartSlugs = items.map((item) => item.productSlug);
  const { products } = useCatalogProducts({
    slugs: cartSlugs,
    enabled: enabled && cartSlugs.length > 0,
  });
  const productsBySlug = useMemo(
    () => new Map(products.map((product) => [product.slug, product])),
    [products],
  );

  const lines = items.map((item) => {
    const product = productsBySlug.get(item.productSlug);
    const unitPriceUsd = product?.basePriceUsd ?? item.unitPricePkr / 280;
    return { item, product, totalUsd: unitPriceUsd * item.quantity };
  });
  const subtotal = formatFromUsd(lines.reduce((total, line) => total + line.totalUsd, 0));

  return { lines, subtotal };
}

export function CartItems({ lines, onProductClick }: {
  lines: ReturnType<typeof useCartLines>["lines"];
  onProductClick?: () => void;
}) {
  const { removeFromCart, setQuantity } = useCart();
  const { formatFromUsd } = useCurrency();

  return (
    <ul className={styles.items}>
      {lines.map(({ item, product, totalUsd }) => (
        <li className={styles.item} key={item.productSlug}>
          <ProductMedia
            alt={item.name}
            className={styles.image}
            height={76}
            src={getProductImageSrc(product?.images[0])}
            width={76}
          />
          <div className={styles.itemDetails}>
            <Link href={`/products/${encodeURIComponent(item.productSlug)}`} onClick={onProductClick}>
              {item.name}
            </Link>
            <span className={styles.sku}>{item.sku}</span>
            <div className={styles.itemActions}>
              <div className={styles.quantity} role="group" aria-label={`Quantity for ${item.name}`}>
                <button
                  aria-label={`Decrease quantity of ${item.name}`}
                  disabled={item.quantity <= 1}
                  onClick={() => setQuantity(item.productSlug, item.quantity - 1)}
                  type="button"
                >
                  −
                </button>
                <span>{item.quantity}</span>
                <button
                  aria-label={`Increase quantity of ${item.name}`}
                  onClick={() => setQuantity(item.productSlug, item.quantity + 1)}
                  type="button"
                >
                  +
                </button>
              </div>
              <button
                className={styles.textButton}
                aria-label={`Remove ${item.name} from cart`}
                onClick={() => removeFromCart(item.productSlug)}
                type="button"
              >
                Remove
              </button>
            </div>
          </div>
          <strong className={styles.lineTotal}>{formatFromUsd(totalUsd)}</strong>
        </li>
      ))}
    </ul>
  );
}
