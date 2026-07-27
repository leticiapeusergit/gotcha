import Link from "next/link";
import { LiftButton } from "@/components/LiftButton";
import styles from "./Header.module.css";

type HeaderProps = {
  active?: "proyectos" | "studio" | "contacto";
};

export function Header({ active }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <nav className={styles.left} aria-label="Principal">
          <LiftButton
            href="/"
            className={active === "proyectos" ? styles.linkActive : styles.link}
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

        <Link href="/" className={styles.logo} aria-label="Gotcha Studio">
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
