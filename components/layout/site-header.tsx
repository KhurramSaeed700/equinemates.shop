"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SignedIn, UserButton, useUser } from "@clerk/nextjs";

import { WishlistDrawer } from "@/components/catalog/wishlist-drawer";
import { CartDrawer } from "@/components/catalog/cart-drawer";
import { SiteHeaderDesktopNav } from "@/components/layout/site-header-desktop-nav";
import { SiteHeaderMobileDrawer } from "@/components/layout/site-header-mobile-drawer";
import { SiteSearch } from "@/components/layout/site-search";
import { SiteSettings } from "@/components/layout/site-settings";
import { useCart } from "@/components/providers/cart-provider";
import { useLanguage } from "@/components/providers/language-provider";
import { useWishlist } from "@/components/providers/wishlist-provider";
import type { NavMenu } from "@/lib/catalog";
import {
  CartIcon,
  CloseIcon,
  HeartIcon,
  MenuIcon,
} from "@/components/ui/icons";

export function SiteHeader({
  clerkEnabled,
  initialSignedIn,
  shopMenus,
}: {
  clerkEnabled: boolean;
  initialSignedIn: boolean;
  shopMenus: NavMenu[];
}) {
  const TOUCH_NAV_QUERY = "(max-width: 680px)";
  const { isLoaded, isSignedIn } = useUser();
  const { itemCount } = useCart();
  const { t } = useLanguage();
  const { productSlugs } = useWishlist();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const cartTriggerRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileNavOpen(false);
      }
    };

    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("keydown", handleEsc);
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!openMenu) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!navRef.current) {
        if (!mobileNavRef.current) {
          return;
        }
      }
      const target = event.target as Node;
      const insideDesktopNav = navRef.current?.contains(target) ?? false;
      const insideMobileNav = mobileNavRef.current?.contains(target) ?? false;
      if (!insideDesktopNav && !insideMobileNav) {
        setOpenMenu(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [openMenu]);

  useEffect(() => {
    if (!mobileNavOpen) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileNavOpen]);

  useEffect(() => {
    const media = window.matchMedia(TOUCH_NAV_QUERY);
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (!event.matches) {
        setMobileNavOpen(false);
        setOpenMenu(null);
      }
    };
    media.addEventListener("change", handleViewportChange);
    return () => {
      media.removeEventListener("change", handleViewportChange);
    };
  }, []);

  const userSignedIn = clerkEnabled
    ? isLoaded
      ? Boolean(isSignedIn)
      : initialSignedIn
    : false;

  return (
    <header
      className={
        mobileNavOpen ? "site-header site-header-nav-open" : "site-header"
      }
    >
      <div className="announcement-bar" suppressHydrationWarning>
        <p suppressHydrationWarning>
          {t("announcement")}
        </p>
      </div>

      <div className="header-utility container">
        <div className="header-utility-left">
          <SiteSearch />
        </div>

        <div className="header-logo-wrap">
          <Link aria-label="Go to homepage" className="brand-mark" href="/dev">
            <Image
              alt="Equinemates"
              className="brand-mark-image brand-mark-image-full brand-mark-image-light"
              height={52}
              priority
              src="/logo-t.png"
              width={240}
            />
            <Image
              alt="Equinemates"
              className="brand-mark-image brand-mark-image-full brand-mark-image-dark"
              height={52}
              priority
              src="/logo-white.png"
              width={240}
            />
            <Image
              alt="Equinemates"
              className="brand-mark-image brand-mark-image-compact brand-mark-image-compact-light-theme"
              height={44}
              priority
              src="/small-logo-light.png"
              width={44}
            />
            <Image
              alt="Equinemates"
              className="brand-mark-image brand-mark-image-compact brand-mark-image-compact-dark-theme"
              height={44}
              priority
              src="/small-logo-light.png"
              width={44}
            />
          </Link>
        </div>

        <div className="header-utility-right">
          <SiteSettings />
          <button
            aria-label="Wishlist"
            className="icon-link header-wishlist-link"
            aria-expanded={wishlistOpen}
            aria-haspopup="dialog"
            onClick={() => setWishlistOpen(true)}
            type="button"
          >
            <HeartIcon height={17} width={17} />
            <span className="counter-dot">{productSlugs.length}</span>
          </button>
          <button
            aria-expanded={cartOpen}
            aria-haspopup="dialog"
            aria-label={`Cart, ${itemCount} items`}
            className="icon-link"
            onClick={() => setCartOpen(true)}
            ref={cartTriggerRef}
            type="button"
          >
            <CartIcon height={17} width={17} />
            <span className="counter-dot">{itemCount}</span>
          </button>
          <button
            aria-controls="mobile-site-nav"
            aria-expanded={mobileNavOpen}
            aria-label={mobileNavOpen ? "Close navigation menu" : "Open navigation menu"}
            className="icon-link mobile-nav-toggle"
            onClick={() => setMobileNavOpen((current) => !current)}
            type="button"
          >
            {mobileNavOpen ? <CloseIcon height={18} width={18} /> : <MenuIcon height={18} width={18} />}
          </button>
          {userSignedIn ? (
            <div className="header-auth-slot">
              <SignedIn>
                <div className="clerk-user-wrap">
                  <UserButton />
                </div>
              </SignedIn>
            </div>
          ) : (
            <Link className="utility-auth-link header-signin-btn" href="/account">
              {t("signIn")}
            </Link>
          )}
        </div>
      </div>

      {cartOpen ? <CartDrawer signedIn={Boolean(userSignedIn)} onClose={() => setCartOpen(false)} /> : null}

      {wishlistOpen ? <WishlistDrawer signedIn={Boolean(userSignedIn)} onClose={() => setWishlistOpen(false)} /> : null}

      <SiteHeaderMobileDrawer
        clerkEnabled={clerkEnabled}
        initialSignedIn={initialSignedIn}
        mobileNavOpen={mobileNavOpen}
        mobileNavRef={mobileNavRef}
        onOpenCart={() => {
          cartTriggerRef.current?.focus();
          setCartOpen(true);
        }}
        onOpenWishlist={() => setWishlistOpen(true)}
        openMenu={openMenu}
        setMobileNavOpen={setMobileNavOpen}
        setOpenMenu={setOpenMenu}
        shopMenus={shopMenus}
      />

      <SiteHeaderDesktopNav
        closeTimerRef={closeTimerRef}
        navRef={navRef}
        openMenu={openMenu}
        setOpenMenu={setOpenMenu}
        shopMenus={shopMenus}
        touchNavQuery={TOUCH_NAV_QUERY}
      />
    </header>
  );
}
