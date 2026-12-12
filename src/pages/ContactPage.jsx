import { useState } from "react";
import { SITE_DATA } from "../data/portfolio";
import PageMeta from "../components/PageMeta";
import WordReveal from "../components/WordReveal";
import MagneticButton from "../components/MagneticButton";
import styles from "./Pages.module.css";

export default function ContactPage() {
  const { email, location, resumeUrl, web3formsKey, links } = SITE_DATA.person;
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [serverMsg, setServerMsg] = useState("");

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Please enter a message (at least 10 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!web3formsKey) {
      setStatus("error");
      setServerMsg(
        `Web3Forms key is not configured yet (set VITE_WEB3FORMS_KEY). Please email ${email} directly.`
      );
      return;
    }

    setStatus("loading");
    setServerMsg("");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: web3formsKey,
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setServerMsg("Message sent. Thank you for reaching out.");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        setServerMsg(data.message || `Could not send message. Please email ${email}.`);
      }
    } catch {
      setStatus("error");
      setServerMsg(`Network error while sending. Please email ${email} directly.`);
    }
  };

  return (
    <section className={styles.band}>
      <PageMeta
        title="Contact — Prakash Chakali"
        description="Get in touch with Prakash Chakali for backend engineering, full-stack development, or collaboration."
      />

      <div className={`container ${styles.contactGrid}`}>
        <div>
          <WordReveal as="h1" text="Get in touch" className={styles.sectionHeading} />
          <p className={styles.lead}>
            Send a message using the form, or reach me directly by email.
          </p>

          <dl className={styles.credBox} style={{ marginTop: "1.75rem" }}>
            <div>
              <dt style={{ fontWeight: 600 }}>Email</dt>
              <dd>
                <a href={`mailto:${email}`} style={{ borderBottom: "1px solid currentColor" }}>
                  {email}
                </a>
              </dd>
            </div>
            <div>
              <dt style={{ fontWeight: 600 }}>Location</dt>
              <dd>{location}</dd>
            </div>
            <div style={{ display: "flex", gap: "1rem", marginTop: "0.5rem" }}>
              <a href={resumeUrl} target="_blank" rel="noopener noreferrer" style={{ borderBottom: "1px solid currentColor" }}>
                Resume PDF
              </a>
              <a href={links.github} target="_blank" rel="noopener noreferrer" style={{ borderBottom: "1px solid currentColor" }}>
                GitHub
              </a>
              {links.linkedin ? (
                <a href={links.linkedin} target="_blank" rel="noopener noreferrer" style={{ borderBottom: "1px solid currentColor" }}>
                  LinkedIn
                </a>
              ) : null}
            </div>
          </dl>
        </div>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.field}>
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name ? <span className={styles.fieldError}>{errors.name}</span> : null}
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email ? <span className={styles.fieldError}>{errors.email}</span> : null}
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              rows={5}
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message ? <span className={styles.fieldError}>{errors.message}</span> : null}
          </div>

          <MagneticButton type="submit" variant="ink" disabled={status === "loading"}>
            {status === "loading" ? "Sending..." : "Send message"}
          </MagneticButton>

          {status === "success" ? (
            <div className={styles.formStatusOk} role="status">{serverMsg}</div>
          ) : null}
          {status === "error" ? (
            <div className={styles.formStatusErr} role="alert">{serverMsg}</div>
          ) : null}
        </form>
      </div>
    </section>
  );
}
