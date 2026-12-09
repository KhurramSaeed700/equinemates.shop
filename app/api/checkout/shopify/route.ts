import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const token = process.env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN;
  const variantMap = process.env.SHOPIFY_VARIANT_MAP;

  if (!domain || !/^[a-z0-9-]+\.myshopify\.com$/i.test(domain) || !token || !variantMap) {
    return NextResponse.json({ message: "Shopify checkout is unavailable." }, { status: 503 });
  }

  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ message: "Sign in before checking out." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const items = body?.items;
    if (!Array.isArray(items) || items.length < 1 || items.length > 250) {
      return NextResponse.json({ message: "Your cart must contain 1 to 250 items." }, { status: 400 });
    }

    const variants = new Map(Object.entries(JSON.parse(variantMap)));
    const lines = [];
    for (const item of items) {
      const merchandiseId = variants.get(item?.productSlug);
      if (typeof merchandiseId !== "string" || !/^gid:\/\/shopify\/ProductVariant\/\d+$/.test(merchandiseId)) {
        return NextResponse.json({ message: "An item in your cart is unavailable for Shopify checkout." }, { status: 409 });
      }
      if (!Number.isSafeInteger(item.quantity) || item.quantity < 1 || item.quantity > 2147483647) {
        return NextResponse.json({ message: "Your cart contains an invalid quantity." }, { status: 400 });
      }
      lines.push({ merchandiseId, quantity: item.quantity });
    }

    const response = await fetch(`https://${domain}/api/2026-10/graphql.json`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "Shopify-Storefront-Private-Token": token,
      },
      body: JSON.stringify({
        query: `mutation CreateCheckoutCart($input: CartInput!) {
          cartCreate(input: $input) {
            cart { checkoutUrl }
            userErrors { code }
            warnings { code }
          }
        }`,
        variables: { input: { lines } },
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error("Shopify request failed");

    const result = await response.json();
    const cart = result.data?.cartCreate;
    if (cart?.userErrors?.length || cart?.warnings?.length) {
      return NextResponse.json({ message: "Shopify could not accept your full cart. Please check item availability." }, { status: 409 });
    }

    const checkoutUrl = new URL(cart?.cart?.checkoutUrl);
    if (result.errors?.length || checkoutUrl.protocol !== "https:") {
      throw new Error("Invalid Shopify checkout response");
    }
    return NextResponse.json({ checkoutUrl: checkoutUrl.href });
  } catch {
    return NextResponse.json({ message: "Could not open Shopify checkout. Please try again." }, { status: 502 });
  }
}
