"use client";

import { useEffect, useRef, useState } from "react";

const SCROLL_THRESHOLD = 150;
const AUTO_HIDE_MS = 10000000;

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  const [idleHide, setIdleHide] = useState(false);
  const idleTimer = useRef<number | null>(null);
  const ticking = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      // requestAnimationFrame thi scroll handler lightweight rahe
      if (!ticking.current) {
        ticking.current = true;
        requestAnimationFrame(() => {
          const y = window.scrollY || document.documentElement.scrollTop;
          setVisible(y > SCROLL_THRESHOLD);
          setIdleHide(false); // scrolling chalu hoy to button dikhaado
          // idle auto-hide reset
          if (idleTimer.current) window.clearTimeout(idleTimer.current);
          idleTimer.current = window.setTimeout(
            () => setIdleHide(true),
            AUTO_HIDE_MS
          );
          ticking.current = false;
        });
      }
    };

    // Initial check (jo user already niche hoy)
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (idleTimer.current) window.clearTimeout(idleTimer.current);
    };
  }, []);

  const scrollToTop = () => {
    // Accessibility: prefers-reduced-motion respect
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  // Show only when visible && not idle-hidden
  const show = visible && !idleHide;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={[
        "fixed right-4 bottom-4 z-80",
        "rounded-full shadow-lg",
        "bg-transparent text-white",
        "hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-white/60",
        "transition-opacity duration-300",
        "p-3 sm:p-3.5",
        show
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none",
      ].join(" ")}
    >
      {/* Simple up-arrow icon (no external libs needed) */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
}
