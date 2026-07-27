"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./GrowImage.module.css";

gsap.registerPlugin(ScrollTrigger);

type GrowImageProps = {
  src: string;
  alt: string;
  className?: string;
  growTo?: number;
  caption?: string;
  as?: "div" | "figure";
  /** cover fills a fixed frame; natural uses the image’s intrinsic height */
  fit?: "cover" | "natural";
};

/**
 * Oliver Grace–style image: clipped frame + scrubbed scale grow while scrolling.
 */
export function GrowImage({
  src,
  alt,
  className,
  growTo = 1.18,
  caption,
  as = "div",
  fit = "cover",
}: GrowImageProps) {
  const wrapRef = useRef<HTMLDivElement | HTMLElement | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { scale: 1.001, yPercent: -5 },
        {
          scale: growTo,
          yPercent: 5,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: wrap,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );
    }, wrap);

    return () => ctx.revert();
  }, [growTo]);

  const classNames = [
    styles.wrap,
    fit === "natural" ? styles.wrapNatural : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const image = (
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={imgRef} src={src} alt={alt} className={styles.img} />
  );

  if (as === "figure") {
    return (
      <figure ref={wrapRef as React.RefObject<HTMLElement>} className={classNames}>
        {image}
        {caption ? <figcaption className={styles.caption}>{caption}</figcaption> : null}
      </figure>
    );
  }

  return (
    <div ref={wrapRef as React.RefObject<HTMLDivElement>} className={classNames}>
      {image}
      {caption ? <span className={styles.caption}>{caption}</span> : null}
    </div>
  );
}
