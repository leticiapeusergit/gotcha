import Link from "next/link";
import { LiftButton, LiftText } from "@/components/LiftButton";
import styles from "./Footer.module.css";

const social = [
  { label: "Linkedin", href: "https://www.linkedin.com/" },
  { label: "Behance", href: "https://www.behance.net/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Contacto", href: "/contacto" },
];

type FooterProps = {
  leftAction?: { label: string; href: string };
  rightAction?: { label: string; href: string };
};

export function Footer({ leftAction, rightAction }: FooterProps) {
  return (
    <footer className={styles.footer}>
      {(leftAction || rightAction) && (
        <div className={styles.actions}>
          {leftAction ? (
            <Link
              href={leftAction.href}
              className={styles.action}
              data-lift-parent
            >
              <LiftText>{leftAction.label}</LiftText>
              <span className={styles.actionLine} aria-hidden />
            </Link>
          ) : (
            <span />
          )}
          {rightAction ? (
            <Link
              href={rightAction.href}
              className={`${styles.action} ${styles.actionRight}`}
              data-lift-parent
            >
              <LiftText>{rightAction.label}</LiftText>
              <span className={styles.actionLine} aria-hidden />
            </Link>
          ) : (
            <span />
          )}
        </div>
      )}

      <div className={styles.main}>
        <div className={styles.mainInner}>
          <div className={styles.brand}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/logo-footer-full.svg"
              alt="GOTCHA"
              className={styles.brandLogo}
              width={335}
              height={47}
            />
            <span className={styles.studio}>Studio</span>
          </div>

          <nav className={styles.social} aria-label="Redes">
            {social.map((item, index) => (
              <LiftButton
                key={item.label}
                href={item.href}
                external={!item.href.startsWith("/")}
                className={index === 0 ? styles.socialActive : styles.socialLink}
              >
                {item.label}
              </LiftButton>
            ))}
          </nav>
        </div>
      </div>

      <div className={styles.copyright}>
        <p>© 2026 Gotcha Studio</p>
      </div>
    </footer>
  );
}
