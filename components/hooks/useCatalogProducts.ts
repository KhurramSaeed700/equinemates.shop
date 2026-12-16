"use client";

import { useEffect, useMemo, useState } from "react";

import { Product } from "@/lib/types";

type CatalogProductsMode = "direct" | "related";

interface UseCatalogProductsOptions {
  slugs?: string[];
  excludeSlugs?: string[];
  limit?: number;
  mode?: CatalogProductsMode;
  enabled?: boolean;
}

interface CatalogProductsResponse {
  products: Product[];
}

function normalizeList(values: string[]) {
  const seen = new Set<string>();
  const normalized: string[] = [];

  for (const value of values) {
    const trimmed = value.trim();
    if (!trimmed || seen.has(trimmed)) {
      continue;
    }

    seen.add(trimmed);
    normalized.push(trimmed);
  }

  return normalized;
}

export function useCatalogProducts({
  slugs = [],
  excludeSlugs = [],
  limit,
  mode = "direct",
  enabled = true,
}: UseCatalogProductsOptions) {
  const normalizedSlugs = useMemo(() => normalizeList(slugs), [slugs]);
  const normalizedExcludeSlugs = useMemo(
    () => normalizeList(excludeSlugs),
    [excludeSlugs],
  );
  const [products, setProducts] = useState<Product[]>([]);
  const [resolvedQueryString, setResolvedQueryString] = useState<string | null>(
    null,
  );
  const queryString = useMemo(() => {
    if (!enabled) {
      return null;
    }

    if (
      normalizedSlugs.length === 0 &&
      normalizedExcludeSlugs.length === 0 &&
      typeof limit !== "number"
    ) {
      return null;
    }

    const params = new URLSearchParams();
    if (normalizedSlugs.length > 0) {
      params.set("slugs", normalizedSlugs.join(","));
    }
    if (normalizedExcludeSlugs.length > 0) {
      params.set("exclude", normalizedExcludeSlugs.join(","));
    }
    if (typeof limit === "number") {
      params.set("limit", String(limit));
    }
    if (mode !== "direct") {
      params.set("mode", mode);
    }

    return params.toString();
  }, [enabled, limit, mode, normalizedExcludeSlugs, normalizedSlugs]);

  useEffect(() => {
    if (!queryString) {
      return;
    }

    const controller = new AbortController();

    const params = new URLSearchParams(queryString);
    const requestedSlugs = params.get("slugs")?.split(",") ?? [];
    const queries: string[] = [];
    // Keep large carts and wishlists working within the public API response cap.
    if (!params.has("limit") && !params.has("mode") && requestedSlugs.length > 100) {
      for (let index = 0; index < requestedSlugs.length; index += 100) {
        const batch = new URLSearchParams(params);
        batch.set("slugs", requestedSlugs.slice(index, index + 100).join(","));
        queries.push(batch.toString());
      }
    } else {
      queries.push(queryString);
    }

    void Promise.all(queries.map(async (query) => {
      const response = await fetch(`/api/catalog/products?${query}`, {
        cache: "no-store",
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`Failed to load catalog products: ${response.status}`);
      }
      const data = (await response.json()) as CatalogProductsResponse;
      return Array.isArray(data.products) ? data.products : [];
    }))
      .then((batches) => {
        if (controller.signal.aborted) return;
        setProducts(batches.flat());
        setResolvedQueryString(queryString);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) {
          return;
        }

        console.error(error);
        setProducts([]);
        setResolvedQueryString(queryString);
      });

    return () => {
      controller.abort();
    };
  }, [queryString]);

  return {
    products: resolvedQueryString === queryString ? products : [],
    isLoading: Boolean(queryString) && resolvedQueryString !== queryString,
  };
}
