"use client";

import Link from "next/link";
import { Dispatch, RefObject, SetStateAction } from "react";

import { useLanguage } from "@/components/providers/language-provider";
import type { NavMenu } from "@/lib/catalog";

interface SiteHeaderDesktopNavProps {
  shopMenus: NavMenu[];
  openMenu: string | null;
  setOpenMenu: Dispatch<SetStateAction<string | null>>;
  navRef: RefObject<HTMLDivElement | null>;
  closeTimerRef: RefObject<number | null>;
  touchNavQuery: string;
}

function toDataToken(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function SiteHeaderDesktopNav({
  shopMenus,
  openMenu,
  setOpenMenu,
  navRef,
  closeTimerRef,
  touchNavQuery,
}: SiteHeaderDesktopNavProps) {
  const { t } = useLanguage();
  const isTouchLikeDevice = () =>
    window.matchMedia("(hover: none), (pointer: coarse)").matches;

  return (
    <nav aria-label={t("mainNavigation")} className="site-nav">
      <div className="container nav-inner" ref={navRef}>
        {shopMenus.map((menu) => (
          <div
            className={
              openMenu === menu.label ? "mega-item mega-item-open" : "mega-item"
            }
            key={menu.label}
          >
            <div className="mega-trigger-row">
              <Link
                aria-expanded={openMenu === menu.label}
                aria-haspopup="true"
                className={
                  openMenu === menu.label
                    ? "nav-link nav-link-active mega-trigger mega-trigger-link"
                    : "nav-link mega-trigger mega-trigger-link"
                }
                data-empty-category={menu.productCount === 0 || undefined}
                title={menu.productCount === 0 ? "Products are coming soon" : undefined}
                href={menu.href}
                onMouseEnter={() => {
                  if (
                    window.matchMedia(touchNavQuery).matches ||
                    isTouchLikeDevice()
                  ) {
                    return;
                  }
                  if (closeTimerRef.current) {
                    clearTimeout(closeTimerRef.current);
                    closeTimerRef.current = null;
                  }
                  setOpenMenu(menu.label);
                }}
                onMouseLeave={() => {
                  if (
                    window.matchMedia(touchNavQuery).matches ||
                    isTouchLikeDevice()
                  ) {
                    return;
                  }
                  if (closeTimerRef.current) {
                    clearTimeout(closeTimerRef.current);
                  }
                  closeTimerRef.current = window.setTimeout(() => {
                    setOpenMenu((current) =>
                      current === menu.label ? null : current,
                    );
                  }, 220);
                }}
                onFocus={() => {
                  if (!isTouchLikeDevice()) {
                    setOpenMenu(menu.label);
                  }
                }}
                onClick={(event) => {
                  if (
                    window.matchMedia(touchNavQuery).matches &&
                    openMenu !== menu.label
                  ) {
                    event.preventDefault();
                    setOpenMenu(menu.label);
                    return;
                  }
                  setOpenMenu(null);
                }}
              >
                <span>{menu.label}</span>
              </Link>
            </div>
            <div
              className="mega-panel"
              data-menu={toDataToken(menu.label)}
              onMouseEnter={() => {
                if (
                  window.matchMedia(touchNavQuery).matches ||
                  isTouchLikeDevice()
                ) {
                  return;
                }
                if (closeTimerRef.current) {
                  clearTimeout(closeTimerRef.current);
                  closeTimerRef.current = null;
                }
                setOpenMenu(menu.label);
              }}
              onMouseLeave={() => {
                if (
                  window.matchMedia(touchNavQuery).matches ||
                  isTouchLikeDevice()
                ) {
                  return;
                }
                if (closeTimerRef.current) {
                  clearTimeout(closeTimerRef.current);
                }
                closeTimerRef.current = window.setTimeout(
                  () => setOpenMenu(null),
                  220,
                );
              }}
            >
              <Link
                className="mega-shop-all"
                data-empty-category={menu.productCount === 0 || undefined}
                title={menu.productCount === 0 ? "Products are coming soon" : undefined}
                href={menu.href}
                onClick={() => setOpenMenu(null)}
              >
                {t("shopAll")} {menu.label}
              </Link>
              {menu.columns.map((column) => (
                <div
                  key={column.heading}
                  className="mega-column"
                  data-column={toDataToken(column.heading)}
                >
                  {column.href ? (
                    <Link
                      className="mega-heading mega-heading-link"
                      data-empty-category={column.productCount === 0 || undefined}
                      title={column.productCount === 0 ? "Products are coming soon" : undefined}
                      href={column.href}
                      onClick={() => setOpenMenu(null)}
                    >
                      {column.heading}
                    </Link>
                  ) : (
                    <strong className="mega-heading">{column.heading}</strong>
                  )}
                  <div className="mega-links">
                    {column.items.map((item) => (
                      <Link
                        data-empty-category={item.productCount === 0 || undefined}
                        title={item.productCount === 0 ? "Products are coming soon" : undefined}
                        href={item.href}
                        key={`${column.heading}-${item.label}`}
                        onClick={() => setOpenMenu(null)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </nav>
  );
}
