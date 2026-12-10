"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function AccountReady({ children, usesLocalLiveKey }: {
  children: ReactNode;
  usesLocalLiveKey: boolean;
}) {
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
      {status === "loading" && (
        <div className="account-loading-screen" role="status" aria-label="Loading account" />
      )}
      {status === "slow" && (
        <section className="panel" role="status">
          <h1>Account sign-in is unavailable</h1>
          <p>{usesLocalLiveKey && ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname)
            ? "Clerk production keys cannot sign in on localhost. Use your Clerk development keys for this address."
            : "Refresh the page to try again."}</p>
        </section>
      )}
      <div hidden={status === "slow"}>{children}</div>
    </div>
  );
}
