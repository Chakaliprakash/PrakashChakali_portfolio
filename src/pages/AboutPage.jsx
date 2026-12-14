import { SITE_DATA } from "../data/portfolio";
import PageMeta from "../components/PageMeta";
import WordReveal from "../components/WordReveal";
import ArchFrame from "../components/ArchFrame";
import styles from "./Pages.module.css";

export default function AboutPage() {
  const { headline, paragraphs, education, certifications } = SITE_DATA.about;

  return (
    <section className={styles.band}>
      <PageMeta
        title="About — Prakash Chakali"
        description="Background, education at Sri Indu College of Engineering and Technology, and certifications of Prakash Chakali."
      />

      <div className="container">
        <div className={styles.aboutGrid}>
          <div>
            <WordReveal as="h1" text={headline} className={styles.sectionHeading} />
            <div className={styles.aboutCopy}>
              {paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <ArchFrame
              src="/images/profile.jpg"
              alt="Prakash Chakali"
              tint="#1F4D3A"
              ink="#F2DC5D"
            />
          </div>
        </div>

        <div className={styles.credGrid}>
          <div className={styles.credBox}>
            <h2>Education</h2>
            <strong>{education.institution}</strong>
            <p>{education.degree}</p>
            <p style={{ color: "var(--color-ink-muted)" }}>
              {education.period} · {education.cgpa}
            </p>
          </div>

          <div className={styles.credBox}>
            <h2>Certifications</h2>
            <ul className={styles.decisions}>
              {certifications.map((c) => (
                <li key={c.title} style={{ display: "flex", alignItems: "center", gap: "0.75rem", paddingLeft: 0 }}>
                  <img src={c.image} alt={c.issuer} style={{ width: 32, height: 32, borderRadius: 8, flexShrink: 0 }} />
                  <span>
                    <strong>{c.title}</strong> — {c.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
