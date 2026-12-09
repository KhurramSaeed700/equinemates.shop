"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

import { useCart } from "@/components/providers/cart-provider";
import { CartIcon, CloseIcon } from "@/components/ui/icons";

import { CartItems, useCartLines } from "./cart-items";
import styles from "./cart-content.module.css";

export function CartDrawer({ signedIn, onClose }: { signedIn: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { items, itemCount } = useCart();
  const { lines, subtotal } = useCartLines(items, signedIn);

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
      aria-labelledby="cart-drawer-title"
      className={styles.drawer}
      id="cart-drawer"
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      ref={dialogRef}
    >
      <div className={styles.drawerInner}>
        <header className={styles.drawerHeader}>
          <h2 id="cart-drawer-title">Your cart <span>({signedIn ? itemCount : 0})</span></h2>
          <button aria-label="Close cart" className={styles.drawerClose} onClick={dismiss} type="button">
            <CloseIcon aria-hidden="true" width={20} height={20} />
          </button>
        </header>
        {signedIn && items.length ? (
          <>
            <div className={styles.drawerItems}><CartItems lines={lines} onProductClick={dismiss} /></div>
            <footer className={styles.drawerFooter}>
              <dl className={styles.totals}>
                <div className={styles.subtotal}><dt>Subtotal</dt><dd>{subtotal}</dd></div>
              </dl>
              <p>Shipping and final totals are confirmed at checkout.</p>
              <Link className="btn-primary" href="/cart#cart-checkout" onClick={dismiss}>Check out</Link>
              <button className={styles.textButton} onClick={dismiss} type="button">Continue shopping</button>
            </footer>
          </>
        ) : (
          <div className={styles.drawerEmpty}>
            <CartIcon aria-hidden="true" width={32} height={32} />
            <p>{signedIn ? "Your cart is empty." : "Sign in to view your cart."}</p>
            {signedIn ? (
              <button className="btn-primary" onClick={dismiss} type="button">Continue shopping</button>
            ) : (
              <Link className="btn-primary" href="/account" onClick={dismiss}>Sign in</Link>
            )}
          </div>
        )}
      </div>
    </dialog>
  );
}
