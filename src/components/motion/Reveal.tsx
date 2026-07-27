"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  as?: keyof HTMLElementTagNameMap;
  y?: number;
  delay?: number;
  duration?: number;
  once?: boolean;
  scale?: number;
};

export function Reveal({
  children,
  className,
  as = "div",
  y = 48,
  delay = 0,
  duration = 1.05,
  once = true,
  scale = 1,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as "div";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(el, { clearProps: "all", opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          autoAlpha: 0,
          y,
          scale: scale === 1 ? 1 : scale,
          filter: "blur(6px)",
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: once ? "play none none none" : "play none none reverse",
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, duration, once, scale, y]);

  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} className={className} style={{ opacity: 0 }}>
      {children}
    </Tag>
  );
}
