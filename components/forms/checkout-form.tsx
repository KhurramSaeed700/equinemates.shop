"use client";

import { FormEvent, useState } from "react";

import { useCart } from "@/components/providers/cart-provider";
import { useCurrency } from "@/components/providers/currency-provider";

import styles from "@/components/catalog/cart-content.module.css";

export function CheckoutForm({ shopifyCheckout }: { shopifyCheckout: boolean }) {
  const { items, clearCart } = useCart();
  const { currency } = useCurrency();
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!items.length) {
      setStatus("Add products to cart before checkout.");
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    setIsSubmitting(true);
    setStatus("");
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          items,
          shippingCity: formData.get("shippingCity"),
          shippingAddress: formData.get("shippingAddress"),
          paymentMethod: formData.get("paymentMethod"),
          currency,
        }),
      });

      const payload = (await response.json()) as {
        message?: string;
        invoiceId?: string;
        orderId?: string;
        exchangeRateFromPkr?: number;
        exchangeRateUpdatedAt?: string;
        currency?: string;
        paymentUrl?: string;
      };

      if (!response.ok) {
        throw new Error(payload.message ?? "Checkout failed.");
      }

      clearCart();
      if (payload.paymentUrl) {
        setStatus("Order created. Redirecting to secure payment...");
        window.location.href = payload.paymentUrl;
        return;
      }

      setStatus(
        `${payload.message ?? "Order created."} Order ${payload.orderId} Invoice ${payload.invoiceId}. Locked ${payload.currency} rate: ${payload.exchangeRateFromPkr} (updated ${payload.exchangeRateUpdatedAt ?? "unknown"}).`,
      );
      form.reset();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Checkout failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  async function openShopifyCheckout() {
    setIsSubmitting(true);
    setStatus("");
    try {
      const response = await fetch("/api/checkout/shopify", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          items: items.map(({ productSlug, quantity }) => ({ productSlug, quantity })),
        }),
      });
      const payload = await response.json();
      if (!response.ok || !payload.checkoutUrl) {
        throw new Error(payload.message ?? "Could not open Shopify checkout.");
      }
      window.location.assign(payload.checkoutUrl);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not open Shopify checkout.");
      setIsSubmitting(false);
    }
  }

  if (!items.length) {
    return status ? <p className={styles.status} role="status">{status}</p> : null;
  }

  if (shopifyCheckout) {
    return (
      <section className={styles.checkoutForm}>
        <h2>Checkout</h2>
        <p>Confirm shipping, discounts, and your final total at checkout.</p>
        <button
          className="btn-primary"
          disabled={isSubmitting}
          onClick={openShopifyCheckout}
          type="button"
        >
          {isSubmitting ? "Opening checkout…" : "Continue to checkout"}
        </button>
        {status ? <p className={styles.status} role="alert">{status}</p> : null}
      </section>
    );
  }

  return (
    <form className={styles.checkoutForm} onSubmit={onSubmit}>
      <fieldset>
        <legend>Delivery</legend>
        <label>
          Shipping address
          <textarea autoComplete="shipping street-address" name="shippingAddress" required rows={3} />
        </label>
        <label>
          City
          <input autoComplete="shipping address-level2" name="shippingCity" required type="text" />
        </label>
      </fieldset>
      <fieldset>
        <legend>Payment</legend>
        <label>
          Payment method
          <select defaultValue="card" name="paymentMethod">
            <option value="card">Credit or debit card</option>
            <option value="bank_transfer">Bank transfer</option>
            <option value="wallet">Digital wallet</option>
          </select>
        </label>
      </fieldset>
      <button className="btn-primary" disabled={isSubmitting} type="submit">
        {isSubmitting ? "Processing…" : "Place order"}
      </button>
      {status ? <p className={styles.status} role="status">{status}</p> : null}
    </form>
  );
}
