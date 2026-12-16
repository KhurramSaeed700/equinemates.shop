import { NextResponse } from "next/server";

import { getImageFromR2 } from "@/lib/server/r2";
import { getR2ConfigurationStatus } from "@/lib/server/r2-config";

import { guardPublicContent } from "@/lib/server/content-protection";
import { watermarkProductImage } from "@/lib/server/image-watermark";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{
    key?: string[];
  }>;
};

function isSafeObjectKey(key: string): boolean {
  return Boolean(key) && !key.split("/").some((segment) => segment === "..");
}

export async function GET(request: Request, context: RouteContext) {
  const blocked = guardPublicContent(request, "images", 300);
  if (blocked) return blocked;

  const { key: keySegments = [] } = await context.params;
  const key = keySegments.join("/");

  if (!isSafeObjectKey(key)) {
    return NextResponse.json({ message: "Image key is invalid." }, { status: 400 });
  }

  if (
    process.env.NODE_ENV === "development" &&
    !getR2ConfigurationStatus().isConfigured
  ) {
    const encodedKey = key.split("/").map(encodeURIComponent).join("/");
    return NextResponse.redirect(
      `https://equinemates.com/api/r2-images/${encodedKey}`,
      { status: 307, headers: { "cache-control": "no-store" } },
    );
  }

  try {
    const image = await getImageFromR2(key);
    const input = Buffer.from(await new Response(image.body).arrayBuffer());
    const output = await watermarkProductImage(input);
    return new Response(new Uint8Array(output), {
      headers: {
        "Cache-Control": "public, max-age=86400",
        "Content-Type": "image/webp",
        "X-Content-Type-Options": "nosniff",
        "Cross-Origin-Resource-Policy": "same-origin",
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not load image from R2.";
    const status =
      error instanceof Error &&
      (error.name === "NoSuchKey" || /not found|no such key/i.test(message))
        ? 404
        : 500;

    console.error("[api/r2-images] R2 image proxy failed.", {
      key,
      message,
      error,
    });

    return NextResponse.json({ message: status === 404 ? "Image not found." : "Image unavailable." }, { status });
  }
}
