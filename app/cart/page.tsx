import type { Metadata } from "next";

import { CartContent } from "@/components/catalog/cart-content";

export const metadata: Metadata = {
  title: "Cart & Checkout",
  description: "International shipping support with secure card, bank transfer, and wallet checkout.",
};

export default function CartPage() {
  const shopifyCheckout = Boolean(
    process.env.SHOPIFY_STORE_DOMAIN &&
    process.env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN &&
    process.env.SHOPIFY_VARIANT_MAP,
  );
  return <CartContent shopifyCheckout={shopifyCheckout} />;
}
