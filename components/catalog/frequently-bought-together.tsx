"use client";

import { useId, useMemo, useState } from "react";
import { useCatalogProducts } from "@/components/hooks/useCatalogProducts";
import { useCart } from "@/components/providers/cart-provider";
import { useCurrency } from "@/components/providers/currency-provider";
import { useMounted } from "@/components/hooks/useMounted";
import { ProductMedia } from "@/components/ui/product-media";
import { getProductImageSrc } from "@/lib/image-utils";
import { Product } from "@/lib/types";

export function FrequentlyBoughtTogether({ product }: { product: Product }) {
  const headingId = useId();
  const { addToCart } = useCart();
  const { formatFromUsd } = useCurrency();
  const mounted = useMounted();
  const { products: defaults } = useCatalogProducts({
    slugs: product.relatedSlugs,
    excludeSlugs: [product.slug],
    limit: 2,
    enabled: true,
  });
  const defaultSlugs = useMemo(
    () => defaults.map((candidate) => candidate.slug),
    [defaults],
  );
  const [manualSelected, setManualSelected] = useState<string[] | null>(null);
  const selected = useMemo(() => {
    if (manualSelected === null) {
      return defaultSlugs;
    }

    return manualSelected.filter((slug) => defaultSlugs.includes(slug));
  }, [defaultSlugs, manualSelected]);

  const toggle = (slug: string) => {
    setManualSelected((current) => {
      const baseSelection =
        current === null
          ? defaultSlugs
          : current.filter((candidate) => defaultSlugs.includes(candidate));

      return baseSelection.includes(slug)
        ? baseSelection.filter((candidate) => candidate !== slug)
        : [...baseSelection, slug];
    });
  };

  const combinedTotalUsd = useMemo(() => {
    let total = product.basePriceUsd;
    defaults.forEach((p) => {
      if (selected.includes(p.slug)) total += p.basePriceUsd;
    });
    return total;
  }, [product, defaults, selected]);

  if (!defaults.length) return null;

  const itemCount = selected.length + 1;
  const formatPrice = (price: number) =>
    mounted ? formatFromUsd(price) : `$${price.toFixed(2)}`;

  const renderItem = (item: Product, isCurrent = false) => (
    <>
      <ProductMedia
        alt=""
        className="fbt-media"
        height={96}
        src={getProductImageSrc(item.images[0])}
        width={96}
      />
      <span className="fbt-item-details">
        {isCurrent && <span className="fbt-item-note">Current product</span>}
        <strong>{item.name}</strong>
        <span className="fbt-item-price">{formatPrice(item.basePriceUsd)}</span>
      </span>
    </>
  );

  return (
    <section className="panel fbt-panel" aria-labelledby={headingId}>
      <h4 id={headingId}>Frequently bought together</h4>
      <ul className="fbt-items">
        <li className="fbt-item">{renderItem(product, true)}</li>
        {defaults.map((item) => (
          <li key={item.slug}>
            <label className="fbt-item fbt-option">
              {renderItem(item)}
              <input
                type="checkbox"
                checked={selected.includes(item.slug)}
                onChange={() => toggle(item.slug)}
              />
            </label>
          </li>
        ))}
      </ul>
      <div className="fbt-actions">
        <div className="fbt-total" aria-live="polite">
          <span>Combined total</span>
          <strong>{formatPrice(combinedTotalUsd)}</strong>
        </div>
        <button
          className="btn-primary"
          type="button"
          onClick={() => {
            defaults.forEach((item) => {
              if (selected.includes(item.slug)) addToCart(item, 1);
            });
            addToCart(product, 1);
          }}
        >
          Add {itemCount} {itemCount === 1 ? "item" : "items"} to cart
        </button>
      </div>
    </section>
  );
}
