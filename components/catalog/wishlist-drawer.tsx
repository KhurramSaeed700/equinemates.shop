"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

import { useCatalogProducts } from "@/components/hooks/useCatalogProducts";
import { useCurrency } from "@/components/providers/currency-provider";
import { useWishlist } from "@/components/providers/wishlist-provider";
import { CloseIcon, HeartIcon } from "@/components/ui/icons";
import { ProductMedia } from "@/components/ui/product-media";
import { getProductImageSrc } from "@/lib/image-utils";

import styles from "./cart-content.module.css";

export function WishlistDrawer({ signedIn, onClose }: {
  signedIn: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { productSlugs, toggle } = useWishlist();
  const { formatFromUsd } = useCurrency();
  const { products, isLoading } = useCatalogProducts({
    slugs: productSlugs,
    enabled: signedIn && productSlugs.length > 0,
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  function dismiss() {
    dialogRef.current?.close();
    onClose();
  }

  return (
    <dialog
      aria-labelledby="wishlist-drawer-title"
      className={styles.drawer}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
      ref={dialogRef}
    >
      <div className={styles.drawerInner}>
        <header className={styles.drawerHeader}>
          <h2 id="wishlist-drawer-title">Your wishlist <span>({signedIn ? productSlugs.length : 0})</span></h2>
          <button aria-label="Close wishlist" className={styles.drawerClose} onClick={dismiss} type="button">
            <CloseIcon aria-hidden="true" width={20} height={20} />
          </button>
        </header>
        {signedIn && products.length > 0 ? (
          <div className={styles.drawerItems}>
            <ul className={styles.items}>
              {products.map((product) => (
                <li className={styles.item} key={product.slug}>
                  <ProductMedia alt="" className={styles.image} height={66} width={66} src={getProductImageSrc(product.images[0])} />
                  <div className={styles.itemDetails}>
                    <Link href={`/products/${product.slug}`} onClick={dismiss}>{product.name}</Link>
                    <span>{formatFromUsd(product.basePriceUsd)}</span>
                  </div>
                  <button aria-label={`Remove ${product.name} from wishlist`} className={styles.drawerClose} onClick={() => toggle(product.slug)} type="button">
                    <CloseIcon aria-hidden="true" width={16} height={16} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className={styles.drawerEmpty}>
            <HeartIcon aria-hidden="true" width={32} height={32} />
            {!signedIn ? (
              <>
                <p>Sign in to view your wishlist.</p>
                <Link className="btn-primary" href="/account" onClick={dismiss}>Sign in</Link>
              </>
            ) : isLoading ? (
              <p role="status">Loading your saved products…</p>
            ) : (
              <>
                <p>{productSlugs.length ? "No saved products are available." : "Your wishlist is empty."}</p>
                <Link className="btn-primary" href="/products" onClick={dismiss}>Browse products</Link>
              </>
            )}
          </div>
        )}
      </div>
    </dialog>
  );
}
