import type { Metadata } from "next";
import Image from "next/image";
import {
  SignIn,
  SignedIn,
  SignedOut,
  UserProfile,
} from "@clerk/nextjs";

import { isClerkEnabledFromKey } from "@/lib/clerk";

export const metadata: Metadata = {
  title: "Account",
  description: "Sign in to manage your Equinemates account, orders, and saved items.",
};

function getShopifyAccountUrl() {
  const value = process.env.SHOPIFY_CUSTOMER_ACCOUNT_URL;
  if (!value) return null;

  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password) {
      return url.href;
    }
  } catch {
    return null;
  }

  return null;
}

export default function AccountPage() {
  const shopifyAccountUrl = getShopifyAccountUrl();
  const clerkEnabled = isClerkEnabledFromKey(
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
  );

  if (!clerkEnabled) {
    return (
      <section className="panel">
        <h2>Account Authentication</h2>
        <p>
          Clerk is configured, but valid API keys are not set yet. Add your real
          Clerk keys in <code>.env.local</code> to enable sign-in and profile
          management cards.
        </p>
      </section>
    );
  }

  return (
    <section className="clerk-account-panel">
      <SignedOut>
        <div className="account-auth-shell">
          <aside className="account-auth-story">
            <Image
              alt="A rider fastening a saddle on a horse"
              className="account-auth-image"
              fill
              priority
              sizes="(max-width: 800px) 100vw, 560px"
              src="/account/horse-being-saddled.jpg"
            />
          </aside>

          <div className="account-auth-form-column">
            <h1 className="visually-hidden">Sign in to Equinemates</h1>
            {shopifyAccountUrl ? (
              <div className="account-shop-signin">
                <a className="btn-primary" href={shopifyAccountUrl}>
                  Sign in with Shop
                </a>
              </div>
            ) : null}
            <div className="clerk-signin-frame">
              <SignIn routing="hash" />
            </div>
          </div>
        </div>
      </SignedOut>
      <SignedIn>
        <div className="clerk-profile-frame">
          <UserProfile routing="hash" />
        </div>
      </SignedIn>
    </section>
  );
}
