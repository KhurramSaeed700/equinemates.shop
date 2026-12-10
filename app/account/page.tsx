import type { Metadata } from "next";
import Image from "next/image";
import {
  SignIn,
  SignedIn,
  SignedOut,
  UserProfile,
} from "@clerk/nextjs";

import { isClerkEnabledFromKey } from "@/lib/clerk";

import { AccountReady } from "./account-ready";

export const metadata: Metadata = {
  title: "Account",
  description: "Sign in to manage your Equinemates account, orders, and saved items.",
};

export default function AccountPage() {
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
    <AccountReady usesLocalLiveKey={
      process.env.NODE_ENV === "development" &&
      Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.startsWith("pk_live_"))
    }>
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
              <div className="clerk-signin-frame">
                {process.env.NODE_ENV === "development" &&
                  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.startsWith("pk_test_") && (
                  <div className="account-shop-preview">
                    <button
                      aria-disabled="true"
                      aria-label="Sign in with Shop (local style preview)"
                      className="cl-socialButtonsBlockButton cl-socialButtonsBlockButton__custom_shop"
                      type="button"
                    >
                      <span className="cl-socialButtonsBlockButtonText">
                        Sign in with Shop
                      </span>
                    </button>
                  </div>
                )}
                <SignIn
                  appearance={{
                    elements: {
                      lastAuthenticationStrategyBadge: { display: "none" },
                    },
                  }}
                  routing="hash"
                />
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
    </AccountReady>
  );
}
