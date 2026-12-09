"use client";

import { useUser } from "@clerk/nextjs";
import Link from "next/link";
import { useState } from "react";

import { CheckoutForm } from "@/components/forms/checkout-form";
import { useCart } from "@/components/providers/cart-provider";
import { useCurrency } from "@/components/providers/currency-provider";
import { CartIcon } from "@/components/ui/icons";

import { PeopleAlsoBought } from "./people-also-bought";
import { RecentlyViewedSection } from "./recently-viewed";
import { CartItems, useCartLines } from "./cart-items";
import styles from "./cart-content.module.css";

export function CartContent({ shopifyCheckout }: { shopifyCheckout: boolean }) {
  const { items, itemCount, clearCart } = useCart();
  const { currency } = useCurrency();
  const { isLoaded, isSignedIn } = useUser();
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const { lines, subtotal } = useCartLines(items, Boolean(isSignedIn));

  return (
    <div className={styles.page}>
      <header className={styles.heading}>
        <h1>Your cart</h1>
        <Link href="/products" className={styles.backLink}>
          <span aria-hidden="true">←</span> Continue shopping
        </Link>
      </header>

      {!isSignedIn ? (
        <section className={styles.empty}>
          <CartIcon aria-hidden="true" />
          {isLoaded ? (
            <>
              <h2>Sign in to view your cart</h2>
              <Link className="btn-primary" href="/account">Sign in</Link>
            </>
          ) : (
            <p role="status">Loading your cart…</p>
          )}
        </section>
      ) : (
        <>
          <div className={items.length ? styles.layout : undefined}>
            <div className={styles.checkout} id="cart-checkout">
              <CheckoutForm shopifyCheckout={shopifyCheckout} />
            </div>
            {items.length ? (
              <section aria-labelledby="cart-summary-title" className={styles.summary}>
                <div className={styles.summaryHeader}>
                  <h2 id="cart-summary-title">Order summary</h2>
                  <span>{itemCount} {itemCount === 1 ? "item" : "items"}</span>
                </div>

                <CartItems lines={lines} />

                <dl className={styles.totals}>
                  <div>
                    <dt>Shipping</dt>
                    <dd>Calculated at checkout</dd>
                  </div>
                  <div className={styles.subtotal}>
                    <dt>Subtotal</dt>
                    <dd><span>{currency}</span> {subtotal}</dd>
                  </div>
                </dl>

                {showClearConfirm ? (
                  <div className={styles.clearConfirm}>
                    <p>Remove all items from your cart?</p>
                    <button
                      className={styles.textButton}
                      onClick={() => {
                        clearCart();
                        setShowClearConfirm(false);
                      }}
                      type="button"
                    >
                      Empty cart
                    </button>
                    <button className={styles.textButton} onClick={() => setShowClearConfirm(false)} type="button">
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button className={styles.textButton} onClick={() => setShowClearConfirm(true)} type="button">
                    Empty cart
                  </button>
                )}
              </section>
            ) : (
              <section className={styles.empty}>
                <CartIcon aria-hidden="true" />
                <h2>Your cart is empty</h2>
                <Link className="btn-primary" href="/products">Explore products</Link>
              </section>
            )}
          </div>

          <div className={styles.recommendations}>
            <PeopleAlsoBought items={items} />
            <RecentlyViewedSection />
          </div>
        </>
      )}
    </div>
  );
}
