"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LiftButton } from "@/components/LiftButton";
import { scrollToId } from "@/lib/scroll";
import styles from "./Header.module.css";

type HeaderProps = {
  active?: "proyectos" | "studio" | "contacto";
};

export function Header({ active }: HeaderProps) {
  const pathname = usePathname();

  function goToProyectos(
    event: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>
  ) {
    if (pathname === "/") {
      event.preventDefault();
      scrollToId("proyectos", false);
      window.history.replaceState(null, "", "/#proyectos");
    }
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <nav className={styles.left} aria-label="Principal">
          <LiftButton
            href="/#proyectos"
            className={active === "proyectos" ? styles.linkActive : styles.link}
            onClick={goToProyectos}
          >
            Proyectos
          </LiftButton>
          <LiftButton
            href="/studio"
            className={active === "studio" ? styles.linkActive : styles.link}
          >
            Studio
          </LiftButton>
        </nav>

        <Link
          href="/#proyectos"
          className={styles.logo}
          aria-label="Gotcha Studio — Proyectos"
          onClick={goToProyectos}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logo-nav.svg" alt="GOTCHA" width={170} height={24} />
        </Link>

        <nav className={styles.right} aria-label="Contacto">
          <LiftButton
            href="/contacto"
            className={active === "contacto" ? styles.linkActive : styles.link}
          >
            Contacto
          </LiftButton>
        </nav>
      </div>
    </header>
  );
}
