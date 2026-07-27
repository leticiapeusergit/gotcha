"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToId, scrollToTop, setLenis } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    document.documentElement.classList.add("has-smooth-scroll");

    return () => {
      gsap.ticker.remove(ticker);
      lenis.destroy();
      lenisRef.current = null;
      setLenis(null);
      ScrollTrigger.getAll().forEach((t) => t.kill());
      document.documentElement.classList.remove("has-smooth-scroll");
    };
  }, []);

  useEffect(() => {
    const hash = typeof window !== "undefined" ? window.location.hash.replace("#", "") : "";

    const run = () => {
      if (hash) {
        scrollToId(hash, true);
      } else {
        scrollToTop(true);
      }
      ScrollTrigger.refresh();
    };

    // Wait a frame so the destination page DOM is ready
    const id = window.requestAnimationFrame(run);
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  return <>{children}</>;
}
