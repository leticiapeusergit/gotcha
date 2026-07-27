import type Lenis from "lenis";

let lenisInstance: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

export function getLenis() {
  return lenisInstance;
}

export function scrollToTop(immediate = true) {
  const lenis = lenisInstance;
  if (lenis) {
    lenis.scrollTo(0, { immediate });
  } else if (typeof window !== "undefined") {
    window.scrollTo({ top: 0, left: 0, behavior: immediate ? "auto" : "smooth" });
  }
}

export function scrollToId(id: string, immediate = false) {
  if (typeof window === "undefined") return;

  const tryScroll = (attemptsLeft: number) => {
    const el = document.getElementById(id);
    if (!el) {
      if (attemptsLeft > 0) {
        window.requestAnimationFrame(() => tryScroll(attemptsLeft - 1));
      }
      return;
    }

    const lenis = lenisInstance;
    if (lenis) {
      lenis.scrollTo(el, { immediate, offset: 0 });
    } else {
      el.scrollIntoView({ behavior: immediate ? "auto" : "smooth", block: "start" });
    }
  };

  tryScroll(20);
}
