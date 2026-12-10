"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function AccountReady({ children }: { children: ReactNode }) {
  const content = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "slow">("loading");

  useEffect(() => {
    const root = content.current;
    if (!root) return;

    let active = true;
    let checking = false;
    async function checkReady() {
      if (checking || !root?.querySelector(".clerk-signin-frame .cl-card .cl-main, .clerk-profile-frame .cl-navbar")) return;
      checking = true;
      observer.disconnect();

      const photo = root.querySelector<HTMLImageElement>(".account-auth-image");
      await Promise.allSettled([document.fonts.ready, photo?.decode()]);
      if (active) setStatus("ready");
    }

    const observer = new MutationObserver(() => void checkReady());
    observer.observe(root, { childList: true, subtree: true });
    void checkReady();
    const timeout = window.setTimeout(() => {
      setStatus((current) => current === "loading" ? "slow" : current);
    }, 15000);

    return () => {
      active = false;
      observer.disconnect();
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <div ref={content}>
      {status !== "ready" && (
        <div className="account-loading-screen" role="status" aria-label={status === "loading" ? "Loading account" : undefined}>
          {status === "slow" && <p>Sign-in is taking longer than expected. Refresh the page to try again.</p>}
        </div>
      )}
      {children}
    </div>
  );
}
