import Link from "next/link";
import styles from "./LiftButton.module.css";

type LiftTextProps = {
  children: string;
  className?: string;
};

/** Dual-line text that slides upward on parent `:hover` via `[data-lift-host]:hover` */
export function LiftText({ children, className }: LiftTextProps) {
  return (
    <span
      className={[styles.viewport, className].filter(Boolean).join(" ")}
      data-lift-host
    >
      <span className={styles.track} data-lift-track>
        <span className={styles.line}>{children}</span>
        <span className={styles.line} aria-hidden>
          {children}
        </span>
      </span>
    </span>
  );
}

type LiftButtonProps = {
  children: string;
  href?: string;
  className?: string;
  external?: boolean;
  as?: "link" | "button" | "span";
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
};

export function LiftButton({
  children,
  href = "#",
  className,
  external,
  as = "link",
  type = "button",
  disabled,
  onClick,
}: LiftButtonProps) {
  const content = <LiftText>{children}</LiftText>;
  const classes = [styles.root, className].filter(Boolean).join(" ");

  if (as === "button") {
    return (
      <button
        type={type}
        className={classes}
        disabled={disabled}
        onClick={onClick as React.MouseEventHandler<HTMLButtonElement>}
      >
        {content}
      </button>
    );
  }

  if (as === "span") {
    return <span className={classes}>{content}</span>;
  }

  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={classes}
        target={external || href.startsWith("http") ? "_blank" : undefined}
        rel={external || href.startsWith("http") ? "noreferrer" : undefined}
        onClick={onClick as React.MouseEventHandler<HTMLAnchorElement>}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={classes}
      onClick={onClick as React.MouseEventHandler<HTMLAnchorElement>}
    >
      {content}
    </Link>
  );
}
