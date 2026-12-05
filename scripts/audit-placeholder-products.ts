import { mkdir, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import { Prisma } from "../lib/generated/prisma/client";
import { isPlaceholderProduct } from "../lib/catalog-availability";
import { prisma } from "../lib/prisma";

type ProductRow = { id: string; slug: string; name: string; sku: string; isActive: boolean; images: string[] };

try {
  const rows = await prisma.$queryRaw<ProductRow[]>`
    SELECT p.id, p.slug, p.name, p.sku, p."isActive",
      COALESCE((SELECT jsonb_agg(url ORDER BY position) FROM "ProductImage" WHERE "productId" = p.id), to_jsonb(p)->'images', '[]'::jsonb) AS images
    FROM "Product" p ORDER BY p.name
  `;
  const candidates = rows.filter((product) => product.isActive && isPlaceholderProduct(product));
  console.log(JSON.stringify({ active: rows.filter((product) => product.isActive).length, placeholders: candidates.length, retained: rows.filter((product) => product.isActive && !isPlaceholderProduct(product)).length, candidates: candidates.map(({ id, name, sku }) => ({ id, name, sku })) }, null, 2));
  if (process.argv.includes("--apply") && candidates.length) {
    // Keep an audit record before the reversible catalog cleanup. No images or orders are deleted.
    const backupDirectory = join(homedir(), ".local", "state", "equinemates", "catalog-backups");
    await mkdir(backupDirectory, { recursive: true, mode: 0o700 });
    const backupPath = join(backupDirectory, `placeholder-products-${Date.now()}.json`);
    await writeFile(backupPath, JSON.stringify(candidates, null, 2), { mode: 0o600 });
    const changed = await prisma.$executeRaw`
      UPDATE "Product" SET "isActive" = false, "updatedAt" = NOW()
      WHERE id IN (${Prisma.join(candidates.map((product) => product.id))}) AND "isActive" = true
    `;
    console.log(JSON.stringify({ deactivated: changed, backupPath }));
  }
} finally {
  await prisma.$disconnect();
}
