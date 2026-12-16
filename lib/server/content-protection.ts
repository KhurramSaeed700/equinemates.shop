// Per-process abuse protection. The platform firewall should enforce global limits.
const clients = new Map<string, { count: number; expiresAt: number }>();
const WINDOW_MS = 60_000;
const MAX_CLIENTS = 10_000;

export function guardPublicContent(request: Request, scope: string, limit = 120) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return Response.json({ message: "Cross-site access is unavailable." }, { status: 403 });
  }

  // Only trust Vercel's platform-provided IP header in Vercel environments.
  const ip = process.env.VERCEL
    ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim()
    : null;
  if (!ip) return null;

  const now = Date.now();
  const key = `${scope}:${ip}`;
  let client = clients.get(key);
  if (!client || client.expiresAt <= now) {
    for (const [entry, value] of clients) {
      if (value.expiresAt <= now) clients.delete(entry);
    }
    if (clients.size >= MAX_CLIENTS) clients.delete(clients.keys().next().value!);
    client = { count: 0, expiresAt: now + WINDOW_MS };
    clients.set(key, client);
  }
  client.count += 1;
  if (client.count <= limit) return null;

  return Response.json({ message: "Too many requests. Please try again shortly." }, {
    status: 429,
    headers: {
      "Retry-After": String(Math.max(1, Math.ceil((client.expiresAt - now) / 1000))),
      "Cache-Control": "no-store",
    },
  });
}
