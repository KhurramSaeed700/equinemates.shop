import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { CategoryComingSoon } from "../components/catalog/category-coming-soon";
import { isPlaceholderProduct } from "../lib/catalog-availability";
import { filterProducts, getCatalogProducts, getNavbarMenus } from "../lib/server/catalog-products";
import { prisma } from "../lib/prisma";

try {
  assert(isPlaceholderProduct({ name: "Example", images: [] }));
  assert(isPlaceholderProduct({ name: "Example", images: ["/place%20holder/1.webp"] }));
  assert(isPlaceholderProduct({ name: "Example", images: ["/images/coming-soon.png"] }));
  assert(isPlaceholderProduct({ name: "Heritage Hoof Tools Edition", images: ["/real.jpg"] }));
  assert(!isPlaceholderProduct({ name: "Real product", images: ["/api/r2-images/real.jpg"] }));
  const products = await getCatalogProducts();
  assert(products.length > 0);
  assert(products.every((product) => !isPlaceholderProduct(product)));
  const menus = await getNavbarMenus();
  let empty = 0;
  let populated = 0;
  for (const menu of menus) {
    for (const entry of [menu, ...menu.columns.filter((column) => column.href), ...menu.columns.flatMap((column) => column.items)]) {
      const params = new URL(entry.href!, "https://equinemates.com").searchParams;
      const matching = await filterProducts({ category: params.get("category") ?? undefined, categoryPath: params.get("path") ?? undefined });
      assert.equal(entry.productCount, matching.length, `${entry.href} count mismatch`);
      if (matching.length === 0) empty++; else populated++;
    }
  }
  const emptyMenu = menus.find((menu) => menu.productCount === 0);
  assert(emptyMenu, "Expected an empty collection for the coming-soon page check");
  const html = renderToStaticMarkup(createElement(CategoryComingSoon, { path: [emptyMenu.label] }));
  assert(html.includes("Products are coming soon"));
  assert(html.includes('href="/products"'));
  console.log(JSON.stringify({ comingSoonPage: "passed", visibleProducts: products.length, emptyCategoryLinks: empty, populatedCategoryLinks: populated }));
} finally { await prisma.$disconnect(); }
