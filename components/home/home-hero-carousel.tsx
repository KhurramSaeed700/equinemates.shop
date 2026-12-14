"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const banners = [
  "/home%20banners/banner-1.webp",
  "/home%20banners/banner-2.webp",
  "/home%20banners/banner-3.webp",
];

export function HomeHeroCarousel() {
  const [active, setActive] = useState(0);

  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (touchStart.current) return;
      setActive((prev) => (prev + 1) % banners.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [active]);

  return (
    <div
      className="hero-carousel"
      onTouchStart={(event) => {
        const touch = event.touches[0];
        touchStart.current = event.touches.length === 1
          ? { x: touch.clientX, y: touch.clientY }
          : null;
      }}
      onTouchCancel={() => { touchStart.current = null; }}
      onTouchEnd={(event) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start || event.touches.length > 0) return;
        const touch = event.changedTouches[0];
        const horizontalDistance = touch.clientX - start.x;
        const verticalDistance = touch.clientY - start.y;
        if (Math.abs(horizontalDistance) < 40 ||
            Math.abs(horizontalDistance) <= Math.abs(verticalDistance)) return;
        setActive((current) =>
          (current + (horizontalDistance < 0 ? 1 : -1) + banners.length) % banners.length
        );
      }}
    >
      <Image
        alt="Equinemates home banner"
        className="hero-carousel-image"
        fill
        priority
        sizes="(max-width: 1040px) 100vw, 58vw"
        src={banners[active]}
      />
      <div className="hero-carousel-dots">
        {banners.map((banner, index) => (
          <button
            aria-label={`Show banner ${index + 1}`}
            className={
              index === active ? "hero-dot hero-dot-active" : "hero-dot"
            }
            key={banner}
            onClick={() => setActive(index)}
            type="button"
          />
        ))}
      </div>
    </div>
  );
}
