"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function StorefrontShell({ children, header, footer, popup }: {
  children: ReactNode; header: ReactNode; footer: ReactNode; popup: ReactNode;
}) {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/b2b") return <>{children}</>;
  return <div className="site-shell">{header}<main className="site-main">{children}</main>{footer}{popup}</div>;
}
