"use client";

import { FormEvent, useMemo, useState } from "react";
import { LiftButton } from "@/components/LiftButton";
import styles from "./ContactForm.module.css";

type Status = "idle" | "loading" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function nameError(value: string) {
  if (!value.trim()) return "Completá tu nombre y apellido.";
  return "";
}

function emailError(value: string) {
  if (!value.trim()) return "Completá tu mail.";
  if (!EMAIL_RE.test(value.trim())) return "Ingresá un mail válido.";
  return "";
}

/** Keep digits and common phone symbols; strip letters. */
function sanitizePhone(value: string) {
  return value.replace(/[^\d+\s()-]/g, "").replace(/(?!^)\+/g, "");
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [touched, setTouched] = useState({ name: false, email: false });
  const [showErrors, setShowErrors] = useState(false);

  const errors = useMemo(
    () => ({
      name: nameError(name),
      email: emailError(email),
    }),
    [name, email]
  );

  const canSubmit = !errors.name && !errors.email;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setShowErrors(true);
    setTouched({ name: true, email: true });

    if (!canSubmit || status === "loading") return;

    setStatus("loading");
    setMessage("");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as {
        ok: boolean;
        error?: string;
        deliver?: {
          endpoint: string;
          payload: Record<string, string>;
        };
      };
      if (!res.ok || !json.ok || !json.deliver) {
        throw new Error(json.error || "No se pudo enviar el mensaje.");
      }

      const deliverRes = await fetch(json.deliver.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(json.deliver.payload),
      });
      const deliverJson = (await deliverRes.json().catch(() => null)) as {
        success?: string | boolean;
        message?: string;
      } | null;

      const success =
        deliverJson?.success === true ||
        deliverJson?.success === "true";

      if (!deliverRes.ok || !success) {
        const raw = deliverJson?.message || "";
        if (/activation/i.test(raw)) {
          throw new Error(
            "Hay que activar el formulario: revisá el mail de FormSubmit en la casilla de Gotcha y hacé clic en Activate."
          );
        }
        throw new Error(
          deliverJson?.message || "No se pudo enviar el mensaje. Probá de nuevo."
        );
      }

      setStatus("success");
      setMessage("");
      setName("");
      setEmail("");
      setPhone("");
      setTouched({ name: false, email: false });
      setShowErrors(false);
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "Error al enviar. Probá de nuevo."
      );
    }
  }

  const nameInvalid = (touched.name || showErrors) && Boolean(errors.name);
  const emailInvalid = (touched.email || showErrors) && Boolean(errors.email);

  if (status === "success") {
    return (
      <div className={styles.successPanel} role="status" aria-live="polite">
        <h2 className={styles.successTitle}>¡Recibimos tu mensaje!</h2>
        <p className={styles.successSubtext}>
          En los próximos 60 minutos uno de nosotros se va a poner en contacto
          con vos.
          <br />
          ¡Estate atento!
        </p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} autoComplete="off" noValidate>
      <Field
        label="Nombre y apellido"
        name="name"
        required
        value={name}
        onChange={(value) => {
          setName(value);
          if (status === "error") setMessage("");
        }}
        onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
        error={nameInvalid ? errors.name : ""}
      />
      <Field
        label="Mail"
        name="email"
        type="email"
        required
        value={email}
        onChange={(value) => {
          setEmail(value);
          if (status === "error") setMessage("");
        }}
        onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
        error={emailInvalid ? errors.email : ""}
      />
      <Field
        label="Teléfono"
        name="phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        value={phone}
        onChange={(value) => setPhone(sanitizePhone(value))}
      />
      <Field label="Empresa y/o proyecto" name="company" />
      <Field label="Contanos" name="message" multiline />

      <div className={styles.footer}>
        {message ? (
          <p className={status === "error" ? styles.error : styles.success} role="status">
            {message}
          </p>
        ) : (
          <span />
        )}
        <LiftButton
          as="button"
          type="submit"
          className={styles.submit}
          disabled={!canSubmit || status === "loading"}
        >
          {status === "loading" ? "Enviando…" : "Enviar"}
        </LiftButton>
      </div>
    </form>
  );
}

type FieldProps = {
  label: string;
  name: string;
  required?: boolean;
  type?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
  multiline?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  error?: string;
};

function Field({
  label,
  name,
  required,
  type = "text",
  inputMode,
  autoComplete = "off",
  multiline,
  value,
  onChange,
  onBlur,
  error,
}: FieldProps) {
  const controlled = onChange !== undefined;
  const errorId = `${name}-error`;

  return (
    <label className={styles.field}>
      <span className={styles.label}>
        {label}
        {required ? <span className={styles.requiredMark} aria-hidden> *</span> : null}
      </span>
      {multiline ? (
        <textarea className={styles.textarea} name={name} required={required} rows={4} />
      ) : (
        <input
          className={error ? `${styles.input} ${styles.inputError}` : styles.input}
          name={name}
          type={type}
          inputMode={inputMode}
          required={required}
          autoComplete={autoComplete}
          value={controlled ? value : undefined}
          onChange={controlled ? (e) => onChange(e.target.value) : undefined}
          onBlur={onBlur}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
        />
      )}
      {error ? (
        <span id={errorId} className={styles.fieldError} role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}
