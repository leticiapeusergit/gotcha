"use client";

import { FormEvent, useState } from "react";
import { LiftButton } from "@/components/LiftButton";
import styles from "./ContactForm.module.css";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "No se pudo enviar el mensaje.");
      }
      setStatus("success");
      setMessage("Mensaje enviado. Te respondemos pronto.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "Error al enviar. Probá de nuevo."
      );
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <Field label="Nombre y apellido" name="name" required placeholder="Manuel Alejandro farias" />
      <Field label="Mail" name="email" type="email" required placeholder="Manuelfarias@gmail.com" />
      <Field label="Teléfono" name="phone" required placeholder="+54 351 2584587" />
      <Field label="Empresa y/o proyecto" name="company" required placeholder="Agroalimentaria" />
      <Field
        label="Contanos"
        name="message"
        required
        multiline
        placeholder="Contanos sobre tu proyecto..."
      />

      <div className={styles.footer}>
        {message ? (
          <p className={status === "error" ? styles.error : styles.success}>{message}</p>
        ) : (
          <span />
        )}
        <LiftButton
          as="button"
          type="submit"
          className={styles.submit}
          disabled={status === "loading"}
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
  placeholder?: string;
  required?: boolean;
  type?: string;
  multiline?: boolean;
};

function Field({
  label,
  name,
  placeholder,
  required,
  type = "text",
  multiline,
}: FieldProps) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>{label}</span>
      {multiline ? (
        <textarea
          className={styles.textarea}
          name={name}
          required={required}
          placeholder={placeholder}
          rows={4}
        />
      ) : (
        <input
          className={styles.input}
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
        />
      )}
    </label>
  );
}
