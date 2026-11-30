"use client";

import type { FormEvent } from "react";
import styles from "./contact.module.css";

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const values = new FormData(event.currentTarget);
    const name = String(values.get("fullName") ?? "").trim();
    const email = String(values.get("workEmail") ?? "").trim();
    const company = String(values.get("companyName") ?? "").trim();
    const message = String(values.get("message") ?? "").trim();
    const subject = `Website enquiry from ${name}`;
    const body = [
      `Full name: ${name}`,
      `Work email: ${email}`,
      `Company name: ${company || "Not provided"}`,
      "",
      "How can we help?",
      message || "Not provided",
    ].join("\n");

    window.location.href = `mailto:connect@peoplespirit.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <div className={styles.formCard}>
      <h2>Send us a message</h2>
      <p>Fill in a few details and we will get back to you promptly.</p>
      <form onSubmit={handleSubmit}>
        <div className={styles.formRow}>
          <div className={styles.field}>
            <label htmlFor="contact-full-name">Full Name <span aria-hidden="true">*</span></label>
            <input id="contact-full-name" name="fullName" type="text" autoComplete="name" placeholder="e.g. Maya Chen" maxLength={120} required />
          </div>
          <div className={styles.field}>
            <label htmlFor="contact-work-email">Work Email <span aria-hidden="true">*</span></label>
            <input id="contact-work-email" name="workEmail" type="email" autoComplete="email" placeholder="maya@company.com" maxLength={254} required />
          </div>
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-company">Company Name</label>
          <input id="contact-company" name="companyName" type="text" autoComplete="organization" placeholder="e.g. LinearScale Health" maxLength={120} />
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-message">How can we help? <span className={styles.optional}>(Optional)</span></label>
          <textarea id="contact-message" name="message" placeholder="Tell us about your team size, support channels, or upcoming project requirements..." maxLength={2000} rows={4} />
        </div>
        <button className={styles.submitButton} type="submit">Send Message <span aria-hidden="true">↗</span></button>
        <p className={styles.formNote}>Opens your email app so you can review and send your message.</p>
      </form>
    </div>
  );
}
