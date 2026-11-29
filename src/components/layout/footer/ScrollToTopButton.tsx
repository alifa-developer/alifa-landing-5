"use client";

import { ArrowUp } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

const ScrollToTopButton = () => {
  const [isActive, setIsActive] = useState(false);
  const animationFrameRef = useRef<number | null>(null);
  const previousBehaviorRef = useRef<{ html: string; body: string } | null>(
    null
  );

  useEffect(() => {
    const scrollThreshold = 120;

    const handleScroll = () => {
      setIsActive(window.scrollY > scrollThreshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }

      if (previousBehaviorRef.current) {
        document.documentElement.style.scrollBehavior =
          previousBehaviorRef.current.html;
        document.body.style.scrollBehavior = previousBehaviorRef.current.body;
        previousBehaviorRef.current = null;
      }
    };
  }, []);

  const handleScrollToTop = () => {
    const html = document.documentElement;
    const body = document.body;
    const root = document.scrollingElement;
    const startY = window.scrollY || root?.scrollTop || 0;

    if (startY <= 0) {
      return;
    }

    if (animationFrameRef.current !== null) {
      window.cancelAnimationFrame(animationFrameRef.current);
    }

    previousBehaviorRef.current = {
      html: html.style.scrollBehavior,
      body: body.style.scrollBehavior,
    };

    // Keep our own rAF animation in control.
    html.style.scrollBehavior = "auto";
    body.style.scrollBehavior = "auto";

    const duration = 550;
    const startTime = performance.now();
    const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

    const finish = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      html.scrollTop = 0;
      body.scrollTop = 0;
      if (root instanceof HTMLElement) {
        root.scrollTop = 0;
      }

      if (previousBehaviorRef.current) {
        html.style.scrollBehavior = previousBehaviorRef.current.html;
        body.style.scrollBehavior = previousBehaviorRef.current.body;
        previousBehaviorRef.current = null;
      }

      animationFrameRef.current = null;
    };

    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = easeOutCubic(progress);
      const nextY = Math.max(0, Math.round(startY * (1 - eased)));

      window.scrollTo(0, nextY);
      html.scrollTop = nextY;
      body.scrollTop = nextY;
      if (root instanceof HTMLElement) {
        root.scrollTop = nextY;
      }

      if (progress < 1 && nextY > 0) {
        animationFrameRef.current = window.requestAnimationFrame(animate);
      } else {
        finish();
      }
    };

    animationFrameRef.current = window.requestAnimationFrame(animate);
  };

  return (
    <div
      className={`fixed bottom-32 right-4 z-50 transition-all duration-300 md:bottom-32 md:right-6 lg:bottom-32 lg:right-6 ${
        isActive
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "translate-y-3 opacity-0 pointer-events-none"
      }`}
    >
      <button
        type="button"
        onClick={handleScrollToTop}
        disabled={!isActive}
        aria-label="Scroll to top"
        className="group flex flex-col items-center gap-1 rounded-md bg-[#f3f4f6] px-3 py-2 text-[#2b3e5a] shadow-md transition-all duration-200 hover:bg-[#e9edf4] active:scale-[0.98]"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2b3e5a] text-white">
          <ArrowUp size={18} />
        </span>
        <span className="text-[10px] font-medium leading-none">Scroll to top</span>
      </button>
    </div>
  );
};

export default ScrollToTopButton;
