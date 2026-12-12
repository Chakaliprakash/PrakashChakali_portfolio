import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { SITE_DATA } from "../data/portfolio";
import { useCapabilities } from "../hooks/useCapabilities";
import PageMeta from "../components/PageMeta";
import styles from "./HomePage.module.css";

const CATEGORY_SHELF = [
  { label: "Java & Spring Boot", iconSrc: "/icons/cat-java.png", to: "/work" },
  { label: "Security & Auth", iconSrc: "/icons/cat-security.png", to: "/work/bidsecure" },
  { label: "Database Internals", iconSrc: "/icons/cat-database.png", to: "/work/minidb" },
  { label: "AI & Retrieval", iconSrc: "/icons/cat-ai.png", to: "/work/citewise" },
  { label: "Full-Stack React", iconSrc: "/icons/cat-react.png", to: "/work/mysterystay" },
  { label: "Cybersecurity", iconSrc: "/icons/cat-cyber.png", to: "/work/sentinelx" },
];

export default function HomePage() {
  const { prefersReduced } = useCapabilities();
  const shelfRef = useRef(null);
  const layers = SITE_DATA.requestTraceLayers;
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const [isTracing, setIsTracing] = useState(false);
  const [selectedSkillFilter, setSelectedSkillFilter] = useState("all");
  const [stackExpanded, setStackExpanded] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const sendRequest = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (prefersReduced) {
      setActiveLayerIdx(layers.length - 1);
      setIsTracing(false);
      return;
    }
    setIsTracing(true);
    setActiveLayerIdx(0);
    let step = 0;
    timerRef.current = setInterval(() => {
      step += 1;
      if (step >= layers.length) {
        clearInterval(timerRef.current);
        timerRef.current = null;
        setIsTracing(false);
        return;
      }
      setActiveLayerIdx(step);
    }, 450);
  };

  const scrollShelf = (dir) => {
    if (!shelfRef.current) return;
    shelfRef.current.scrollBy({ left: dir * 420, behavior: "smooth" });
  };

  const activeLayer = layers[activeLayerIdx];
  const allSkills = SITE_DATA.skills.flatMap((g) =>
    g.items.map((item) => ({ ...item, category: g.category }))
  );
  const visibleSkills =
    selectedSkillFilter === "all"
      ? allSkills
      : allSkills.filter((s) => s.projects.includes(selectedSkillFilter));

  return (
    <>
      <PageMeta
        title="Prakash Chakali — Software Engineer"
        description="Java, Spring Boot, database internals, cybersecurity, and full-stack engineering portfolio of Prakash Chakali."
      />

      {/* 1. Apple Store Split Hero */}
      <section className={styles.heroSection}>
        <div className={`container ${styles.heroRow}`}>
          <h1 className={styles.heroTitle}>
            <span>{SITE_DATA.person.name}. </span>
            <span className={styles.heroMuted}>
              The best way to build the systems you rely on.
            </span>
          </h1>

          <div className={styles.specialistCol}>
            <div className={styles.specialistItem}>
              <img
                src="/images/profile.jpg"
                alt="Prakash Chakali"
                className={styles.avatarRound}
              />
              <div>
                <p className={styles.specLabel}>Need a backend engineer?</p>
                <Link to="/contact" className={styles.blueLink}>
                  Ask Prakash &rsaquo;
                </Link>
              </div>
            </div>

            <div className={styles.specialistItem}>
              <span className={styles.locBadge} aria-hidden="true">IN</span>
              <div>
                <p className={styles.specLabel}>{SITE_DATA.person.location}</p>
                <a
                  href={SITE_DATA.person.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.blueLink}
                >
                  View Resume PDF &rsaquo;
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Category Strip */}
        <div className={`container ${styles.categoryStrip}`} aria-label="Engineering areas">
          {CATEGORY_SHELF.map((cat) => (
            <Link key={cat.label} to={cat.to} className={styles.categoryCard}>
              <img
                src={cat.iconSrc}
                alt=""
                className={styles.categoryRoundPng}
                aria-hidden="true"
              />
              <span className={styles.categoryLabel}>{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 2. "The latest." Horizontal Project Shelf */}
      <section className={styles.shelfSection} aria-label="Featured projects">
        <div className="container">
          <div className={styles.shelfHeader}>
            <h2 className={styles.shelfTitle}>
              <span>The latest. </span>
              <span className={styles.shelfMuted}>Take a look at what I&apos;ve built, right now.</span>
            </h2>
            <div className={styles.shelfControls}>
              <button
                type="button"
                className={styles.chevronBtn}
                onClick={() => scrollShelf(-1)}
                aria-label="Scroll projects left"
              >
                &lsaquo;
              </button>
              <button
                type="button"
                className={styles.chevronBtn}
                onClick={() => scrollShelf(1)}
                aria-label="Scroll projects right"
              >
                &rsaquo;
              </button>
            </div>
          </div>
        </div>

        <div ref={shelfRef} className={styles.horizontalShelf}>
          {SITE_DATA.collections.map((item) => {
            const isDarkCard = item.id === "sentinelx" || item.id === "mysterystay";
            return (
              <article
                key={item.id}
                className={`${styles.productCard} ${isDarkCard ? styles.productCardDark : ""}`}
              >
                <div className={styles.productCardTop}>
                  <p className={styles.cardEyebrow}>
                    {item.subtitle}
                    {item.status ? ` · ${item.status}` : ""}
                  </p>
                  <h3 className={styles.cardTitle}>
                    <Link to={`/work/${item.id}`}>{item.title}</Link>
                  </h3>
                  <p className={styles.cardSub}>{item.problem}</p>
                  <div className={styles.cardActions}>
                    <Link to={`/work/${item.id}`} className={styles.cardActionPrimary}>
                      Case study
                    </Link>
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.cardActionLink}
                    >
                      GitHub
                    </a>
                    {item.liveUrl ? (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.cardActionLink}
                      >
                        Live demo
                      </a>
                    ) : null}
                  </div>
                </div>

                <Link to={`/work/${item.id}`} className={styles.cardMedia} aria-label={`${item.title} case study`}>
                  <img src={item.image} alt={item.title} loading="lazy" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. "Engineering in action." (Live Request Pipeline + How I Work) */}
      <section className={styles.shelfSection}>
        <div className="container">
          <h2 className={styles.shelfTitle}>
            <span>Backend architecture. </span>
            <span className={styles.shelfMuted}>See a request flow in real time.</span>
          </h2>

          <div className={styles.twoColGrid}>
            <div className={styles.appleCard}>
              <div className={styles.pipelineTop}>
                <div>
                  <p className={styles.cardEyebrow}>INTERACTIVE TRACE</p>
                  <h3 className={styles.cardTitle}>Live request flow</h3>
                </div>
                <button type="button" className={styles.primaryPill} onClick={sendRequest}>
                  {isTracing ? "Tracing..." : "Send a request"}
                </button>
              </div>

              <ol className={styles.layerPills}>
                {layers.map((layer, idx) => (
                  <li key={layer.id}>
                    <button
                      type="button"
                      className={`${styles.layerPill} ${idx === activeLayerIdx ? styles.layerPillActive : ""}`}
                      onClick={() => {
                        if (timerRef.current) clearInterval(timerRef.current);
                        setIsTracing(false);
                        setActiveLayerIdx(idx);
                      }}
                    >
                      {layer.name}
                    </button>
                  </li>
                ))}
              </ol>

              <motion.div
                key={activeLayer.id}
                className={styles.traceOutput}
                initial={prefersReduced ? false : { opacity: 0.7, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                <strong>{activeLayer.name}</strong>
                <p>{activeLayer.explanation}</p>
                <code>{activeLayer.payload}</code>
              </motion.div>
            </div>

            <div className={styles.appleCard}>
              <p className={styles.cardEyebrow}>ENGINEERING PRINCIPLES</p>
              <h3 className={styles.cardTitle}>How I build software</h3>
              <ul className={styles.principlesList}>
                {SITE_DATA.howIWork.map((w) => (
                  <li key={w.title}>
                    <strong>{w.title}</strong>
                    <span>{w.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. "Technical stack." Minimized by default, expands on click */}
      <section className={styles.shelfSection}>
        <div className="container">
          <div className={styles.stackHeaderRow}>
            <h2 className={styles.shelfTitle} style={{ marginBottom: 0 }}>
              <span>Technical stack. </span>
              <span className={styles.shelfMuted}>Java, Spring Boot, databases, and tools.</span>
            </h2>
            <div className={styles.stackToggleGroup}>
              <button
                type="button"
                className={styles.primaryPill}
                aria-expanded={stackExpanded}
                onClick={() => setStackExpanded((v) => !v)}
              >
                {stackExpanded ? "Hide technical stack" : `Show technical stack (${allSkills.length})`}
              </button>
              <Link to="/stack" className={styles.blueLink}>
                Open full page &rsaquo;
              </Link>
            </div>
          </div>

          {stackExpanded ? (
            <div style={{ marginTop: "1.5rem" }}>
              <div className={styles.filterPills} role="group" aria-label="Filter skills by project">
                <button
                  type="button"
                  className={`${styles.filterPill} ${selectedSkillFilter === "all" ? styles.filterPillActive : ""}`}
                  onClick={() => setSelectedSkillFilter("all")}
                >
                  All skills
                </button>
                {SITE_DATA.collections.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`${styles.filterPill} ${selectedSkillFilter === c.id ? styles.filterPillActive : ""}`}
                    onClick={() => setSelectedSkillFilter(c.id)}
                  >
                    {c.title}
                  </button>
                ))}
              </div>

              <div className={styles.skillsGrid}>
                {visibleSkills.map((skill) => (
                  <div key={skill.name} className={styles.skillCard}>
                    <span
                      className={styles.skillDot}
                      style={{ backgroundColor: skill.swatch }}
                      aria-hidden="true"
                    />
                    <div>
                      <p className={styles.skillName}>{skill.name}</p>
                      <p className={styles.skillCat}>{skill.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* 5. Experience, Hackathon & Credentials */}
      <section className={styles.shelfSection}>
        <div className="container">
          <h2 className={styles.shelfTitle}>
            <span>Experience &amp; hackathon. </span>
            <span className={styles.shelfMuted}>Applied engineering builds.</span>
          </h2>

          <div className={styles.twoColGrid}>
            <div className={styles.appleCard}>
              <div className={styles.expHead}>
                <div>
                  <p className={styles.cardEyebrow}>INTERNSHIP</p>
                  <h3 className={styles.cardTitle}>{SITE_DATA.internship.role}</h3>
                  <p className={styles.cardSub}>{SITE_DATA.internship.project}</p>
                </div>
                <img
                  src={SITE_DATA.internship.image}
                  alt="MysteryStay full-stack project"
                  className={styles.expThumb}
                  loading="lazy"
                />
              </div>
              <p className={styles.cardSub}>{SITE_DATA.internship.summary}</p>
              <ul className={styles.bulletList}>
                {SITE_DATA.internship.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>

            <div className={styles.appleCard}>
              <div className={styles.expHead}>
                <div>
                  <p className={styles.cardEyebrow}>
                    {SITE_DATA.hackathon.organization} · {SITE_DATA.hackathon.date}
                  </p>
                  <h3 className={styles.cardTitle}>{SITE_DATA.hackathon.event}</h3>
                  <p className={styles.cardSub}>{SITE_DATA.hackathon.role}</p>
                </div>
                <img
                  src={SITE_DATA.hackathon.image}
                  alt="CiteWise hackathon build"
                  className={styles.expThumb}
                  loading="lazy"
                />
              </div>
              <ul className={styles.bulletList}>
                {SITE_DATA.hackathon.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.appleCard} style={{ marginTop: "1.25rem" }}>
            <p className={styles.cardEyebrow}>EDUCATION &amp; CERTIFICATIONS</p>
            <h3 className={styles.cardTitle}>{SITE_DATA.about.education.institution}</h3>
            <p className={styles.cardSub}>
              {SITE_DATA.about.education.degree} ({SITE_DATA.about.education.period} · {SITE_DATA.about.education.cgpa})
            </p>
            <ul className={styles.bulletList}>
              {SITE_DATA.about.certifications.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
