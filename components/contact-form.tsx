"use client";

import { useState, type FormEvent } from "react";
import styles from "./contact-form.module.css";

export function ContactForm() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    setPending(true);
    setStatus("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();
      if (response.ok && result.success) {
        form.reset();
        setStatus("Thanks for getting in touch. Your message was sent.");
      } else {
        setStatus(result.error || "Please try again or email me directly.");
      }
    } catch {
      setStatus("Couldn’t send your message. Please try again or email me directly.");
    } finally {
      setPending(false);
    }
  }

  return (
    <details className={styles.contact}>
      <summary>Send a message here</summary>
      <form onSubmit={submit} method="post" action="/api/contact">
        <label>Name<input name="name" autoComplete="name" maxLength={100} required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        <input name="company" type="hidden" />
        <label>Subject<input name="subject" maxLength={150} required /></label>
        <label>Message<textarea name="message" rows={5} maxLength={5000} required /></label>
        <button className="pill pill-dark" disabled={pending}>{pending ? "Sending…" : "Send message"}</button>
        <p role="status">{status}</p>
      </form>
    </details>
  );
}
