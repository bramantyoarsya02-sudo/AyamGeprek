"use client";

import React, { useEffect, useRef } from "react";

interface ParallaxBackdropProps {
  /** Image URL for fixed-window / mobile-parallax banners */
  imageUrl?: string;
  /** Alt description for accessibility (aria-label when decorative background is hidden) */
  alt?: string;
  /** Custom children (e.g. multi-slide Hero <Image> layers) for parallax scrolling */
  children?: React.ReactNode;
  /**
   * "fixed-window": Uses crisp viewport-pinned CSS `lg:bg-fixed` on desktop (so content layers
   * slide cleanly over a stationary background image behind a cut-out window) + GPU `translate3d`
   * parallax fallback on touch/mobile devices where `background-attachment: fixed` is unsupported.
   *
   * "hero": GPU `translate3d` depth parallax for top-of-page hero sections as the next section
   * slides up over the hero.
   */
  mode?: "fixed-window" | "hero";
  /** Parallax strength factor (0.25–0.55 recommended for hero/mobile). Default 0.4 */
  speed?: number;
  /** Extra classes applied to the outer backdrop layer */
  className?: string;
  /** Opacity class for the photo layer (e.g. "opacity-100" or "opacity-45") */
  imageOpacityClass?: string;
}

export default function ParallaxBackdrop({
  imageUrl,
  children,
  mode = "fixed-window",
  speed = 0.4,
  className = "",
  imageOpacityClass = "opacity-100",
}: ParallaxBackdropProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const layer = layerRef.current;
    if (!outer || !layer) return;

    const reducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reducedMotion) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      if (mode === "hero") {
        // Hero starts at top of page: as user scrolls down, shift backdrop down slower than content
        const scrolled = Math.max(0, -rect.top);
        const maxShift = Math.min(rect.height * 0.45, 320);
        const y = Math.min(scrolled * speed, maxShift);
        layer.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(1.06)`;
        return;
      }

      // For "fixed-window": desktop/laptop (>= 768px with hover pointer) uses native CSS `md:bg-fixed`
      // (zero lag, exact viewport-pinned window behind scrolling white content sheets).
      // Only run JS GPU parallax on touch/mobile viewports (< 768px) where `bg-fixed` is unsupported on iOS.
      const isDesktopFixed =
        window.matchMedia?.("(min-width: 768px) and (hover: hover)").matches ??
        false;
      if (isDesktopFixed && imageUrl && !children) {
        layer.style.transform = "";
        return;
      }

      // Section progress from -1 (entering bottom) to +1 (leaving top)
      if (rect.bottom < -120 || rect.top > vh + 120) return;
      const centerOffset = rect.top + rect.height / 2 - vh / 2;
      const normalized = Math.max(-1, Math.min(1, centerOffset / vh));
      const travel = rect.height * 0.22;
      const y = -normalized * travel;
      layer.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [mode, speed, imageUrl, children]);

  if (mode === "hero") {
    return (
      <div
        ref={outerRef}
        aria-hidden="true"
        className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
      >
        <div
          ref={layerRef}
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={outerRef}
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
    >
      {imageUrl && !children ? (
        <div
          ref={layerRef}
          style={{ backgroundImage: `url("${imageUrl}")` }}
          className={`absolute -inset-y-[24%] inset-x-0 md:inset-0 bg-cover bg-center bg-no-repeat md:bg-fixed will-change-transform md:will-change-auto ${imageOpacityClass}`}
        />
      ) : (
        <div
          ref={layerRef}
          className={`absolute -inset-y-[22%] inset-x-0 will-change-transform ${imageOpacityClass}`}
        >
          {children}
        </div>
      )}
    </div>
  );
}
