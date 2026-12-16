"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useUser } from "@clerk/nextjs";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useCart } from "@/components/providers/cart-provider";
import { useCurrency } from "@/components/providers/currency-provider";
import { useWishlist } from "@/components/providers/wishlist-provider";
import { useCatalogProducts } from "@/components/hooks/useCatalogProducts";
import { FormattedDescription } from "@/components/ui/formatted-description";
import { ProductMedia } from "@/components/ui/product-media";
import { getProductImageSrc } from "@/lib/image-utils";
import { Product } from "@/lib/types";

interface ProductPreviewModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductPreviewModal({
  product: initialProduct,
  isOpen,
  onClose,
}: ProductPreviewModalProps) {
  const router = useRouter();
  const { formatFromUsd } = useCurrency();
  const { addToCart } = useCart();
  const { has: hasInWishlist, toggle } = useWishlist();
  const { isSignedIn } = useUser();
  const [selectedSlug, setSelectedSlug] = useState(initialProduct.slug);
  const variations = initialProduct.listingVariations ?? [];
  const { products: variationProducts, isLoading: variationsLoading } = useCatalogProducts({
    slugs: variations.map((variation) => variation.slug),
    enabled: isOpen && variations.length > 1,
  });
  const selectedVariation = variations.find((variation) => variation.slug === selectedSlug);
  const resolvedProduct = selectedSlug === initialProduct.slug
    ? initialProduct
    : variationProducts.find((item) => item.slug === selectedSlug);
  const product = resolvedProduct ?? { ...initialProduct, ...selectedVariation };
  const safeImages = useMemo(
    () =>
      product.images.length > 0
        ? product.images.map(getProductImageSrc)
        : ["/place holder/1.webp"],
    [product.images],
  );
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const lastImageClickAtRef = useRef(0);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousPosition = document.body.style.position;
    const previousTop = document.body.style.top;
    const previousWidth = document.body.style.width;
    const previousOverscrollBehavior = document.body.style.overscrollBehavior;
    const scrollY = window.scrollY;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    document.body.style.overscrollBehavior = "none";
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.position = previousPosition;
      document.body.style.top = previousTop;
      document.body.style.width = previousWidth;
      document.body.style.overscrollBehavior = previousOverscrollBehavior;
      window.scrollTo(0, scrollY);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isWishlisted = hasInWishlist(product.slug);
  const activeImage = safeImages[activeImageIndex] ?? "/place holder/1.webp";
  const productHref = `/products/${product.slug}`;

  const openProductPage = () => {
    router.push(productHref);
  };

  const handleImageClick = () => {
    const clickedAt = Date.now();

    if (clickedAt - lastImageClickAtRef.current <= 450) {
      lastImageClickAtRef.current = 0;
      openProductPage();
      return;
    }

    lastImageClickAtRef.current = clickedAt;
  };

  return (
    <div className="preview-modal-overlay" onClick={onClose}>
      <div className="preview-modal-backdrop" />
      <div className="preview-modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          aria-label="Close preview"
          className="preview-modal-close"
          onClick={onClose}
          type="button"
        >
          <span aria-hidden="true">&times;</span>
        </button>

        <div className="preview-modal-body">
          <div className="preview-modal-gallery">
            <div className="preview-modal-images">
              <div
                className="preview-modal-image-stage"
                onClick={handleImageClick}
                title="Open product page"
              >
                <ProductMedia
                  alt={`${product.name} image ${activeImageIndex + 1}`}
                  className="preview-modal-image"
                  height={720}
                  src={activeImage}
                  width={720}
                />
              </div>
              {safeImages.length > 1 ? (
                <div className="preview-modal-thumbs">
                  {safeImages.map((image, index) => (
                    <button
                      aria-label={`Show preview image ${index + 1}`}
                      className={
                        index === activeImageIndex
                          ? "preview-modal-thumb preview-modal-thumb-active"
                          : "preview-modal-thumb"
                      }
                      key={`${image}-${index}`}
                      onClick={() => setActiveImageIndex(index)}
                      type="button"
                    >
                      <ProductMedia
                        alt={`${product.name} thumbnail ${index + 1}`}
                        className="preview-modal-thumb-image"
                        height={84}
                        src={image}
                        width={84}
                      />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          <div className="preview-modal-info">
            <h2 className="preview-modal-title">{product.name}</h2>
            <div className="preview-modal-rating-row">
              <span className="preview-modal-stars">{"\u2605\u2605\u2605\u2605\u2606"}</span>
              <span>{product.rating.toFixed(1)}</span>
              <span>{product.reviewCount} reviews</span>
              <span>{product.stock} in stock</span>
            </div>

            <div className="preview-modal-price-card">
              <div className="preview-modal-price-row">
                <p className="preview-modal-price">{formatFromUsd(product.basePriceUsd)}</p>
              </div>
            </div>

            <div className="preview-modal-meta">
              <p className="preview-modal-category">
                <span className="preview-modal-label">Category:</span> {product.category}
              </p>
              <p className="preview-modal-sku">
                <span className="preview-modal-label">SKU:</span> {product.sku}
              </p>
            </div>

            {variations.length > 1 ? (
              <div className="preview-modal-listing-variations">
                <p className="preview-modal-variant-label">Style: {product.name}</p>
                <div className="preview-modal-variation-list" aria-label="Choose a product variation">
                  {variations.map((variation) => (
                    <button
                      aria-label={`${variation.name}, ${formatFromUsd(variation.basePriceUsd)}`}
                      aria-pressed={variation.slug === selectedSlug}
                      className="preview-modal-variation-choice"
                      key={variation.id}
                      onClick={() => {
                        setSelectedSlug(variation.slug);
                        setActiveImageIndex(0);
                      }}
                      title={variation.name}
                      type="button"
                    >
                      <ProductMedia alt={variation.name} height={96} width={96} src={getProductImageSrc(variation.images[0])} />
                      <strong>{formatFromUsd(variation.basePriceUsd)}</strong>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {product.variants.length > 0 ? (
              <div className="preview-modal-variants">
                {product.variants.map((variant) => (
                  <div className="preview-modal-variant-block" key={variant.id}>
                    <p className="preview-modal-variant-label">{variant.label}</p>
                    <div className="preview-modal-variant-options">
                      {variant.options.map((option) => (
                        <span className="preview-modal-variant-chip" key={option}>
                          {option}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}

            <div className="preview-modal-description">
              <FormattedDescription text={product.shortDescription} />
            </div>

            <div className="preview-modal-actions">
              {isSignedIn ? (
                <>
                <button
                  className="btn-primary preview-modal-action-button"
                  disabled={!resolvedProduct || product.stock <= 0}
                  onClick={() => addToCart(product, 1)}
                  type="button"
                >
                  {!resolvedProduct ? (variationsLoading ? "Loading…" : "Unavailable") : product.stock <= 0 ? "Sold out" : "Add to cart"}
                </button>
                <button
                  className="btn-secondary preview-modal-action-button"
                  onClick={() => toggle(product.slug)}
                  type="button"
                >
                  {isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                </button>
                </>
              ) : null}
              <Link
                aria-label={`View ${product.name} product page`}
                className="btn-secondary preview-modal-action-button preview-modal-view-product"
                href={productHref}
              >
                View product page
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
