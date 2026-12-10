"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { parseCount } from "./parseCount";

export { parseCount };

const REDUCED = "(prefers-reduced-motion: reduce)";

export default function Motion() {
  const pathname = usePathname();

  // Scroll reveal + counters — run once on mount. (Tilt/parallax removed, ADR-0001 #5.)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia(REDUCED).matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    // ── Scroll reveal ──────────────────────────────────────
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );
    for (const el of revealEls) {
      el.dataset.armed = "true";
      io.observe(el);
    }

    // ── Counters ───────────────────────────────────────────
    const countEls = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    const cio = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          cio.unobserve(el);
          const { n, suffix } = parseCount(el.dataset.value ?? "0");
          const start = performance.now();
          const dur = 1200;
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = Math.round(n * eased) + suffix;
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 },
    );
    for (const el of countEls) cio.observe(el);

    return () => {
      io.disconnect();
      cio.disconnect();
    };
  }, []);

  // Route transition fade — restart animation on pathname change.
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia(REDUCED).matches) return;
    const root = document.querySelector<HTMLElement>("main, [data-route-root]");
    if (!root) return;
    root.classList.remove("route-fade");
    // force reflow to restart animation
    void root.offsetWidth;
    root.classList.add("route-fade");
  }, [pathname]);

  return null;
}