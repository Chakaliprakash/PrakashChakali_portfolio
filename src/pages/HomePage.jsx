import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { SITE_DATA } from "../data/portfolio";
import { useCapabilities } from "../hooks/useCapabilities";
import PageMeta from "../components/PageMeta";
import styles from "./HomePage.module.css";

const CATEGORY_SHELF = [
  { label: "Java & Spring Boot", iconSrc: "/icons/cat-java.png", to: "/work" },
  { label: "DSA & Algorithms", iconSrc: "/icons/cert-dsa.svg", to: "/work/dsa-contest-arena" },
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
  const [stackExpanded, setStackExpanded] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [autoScroll, setAutoScroll] = useState(true);
  const [shelfPaused, setShelfPaused] = useState(false);
  const [picOpen, setPicOpen] = useState(false);
  const [ghProfile, setGhProfile] = useState(null);
  const [ghRepos, setGhRepos] = useState([]);
  const [leetcodeSolved, setLeetcodeSolved] = useState(78);
  const timerRef = useRef(null);
  const scrollDirRef = useRef(1);
  const manualOverrideUntilRef = useRef(0);
  const shelfPausedRef = useRef(false);

  useEffect(() => {
    shelfPausedRef.current = shelfPaused;
  }, [shelfPaused]);

  useEffect(() => {
    let cancelled = false;
    const featuredRepoNames = new Set([
      "Chakaliprakash",
      "PrakashChakali_portfolio",
      "Valentine-s-Surprise-",
      "MysteryStay",
      "mystery_stay",
      "SentinelX",
      "CiteWise",
      "DSA-Contest-Arena",
      "MiniDB",
      "LogSentry",
      "Finix_BankingFInancialTransaction",
      "SpringAI",
    ]);
    const fallbackByName = new Map(
      SITE_DATA.otherGithubRepos.map((item) => [item.name, item])
    );

    Promise.all([
      fetch("https://api.github.com/users/Chakaliprakash").then((r) => (r.ok ? r.json() : null)),
      fetch("https://api.github.com/users/Chakaliprakash/repos?per_page=100&sort=updated").then(
        (r) => (r.ok ? r.json() : null)
      ),
    ])
      .then(([profile, repos]) => {
        if (cancelled) return;
        if (profile && typeof profile.public_repos === "number") {
          setGhProfile(profile);
        }
        if (Array.isArray(repos)) {
          const additional = repos
            .filter((repo) => !repo.fork && !featuredRepoNames.has(repo.name))
            .slice(0, 6)
            .map((repo) => {
              const meta = fallbackByName.get(repo.name);
              return {
                id: repo.id,
                name: meta ? meta.title : repo.name,
                language: repo.language || meta?.language || "",
                description:
                  repo.description ||
                  meta?.description ||
                  "Public engineering repository on GitHub.",
                html_url: repo.html_url,
              };
            });
          setGhRepos(additional);
        }
      })
      .catch(() => {});
    fetch("https://leetcode-api-faisalshohag.vercel.app/6KQA49DFWL")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!cancelled && d && typeof d.totalSolved === "number") {
          setLeetcodeSolved(d.totalSolved);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!picOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setPicOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [picOpen]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (prefersReduced || !autoScroll) return;
    const el = shelfRef.current;
    if (!el) return;

    let rafId = 0;
    let lastTime = performance.now();
    let virtualScroll = el.scrollLeft;
    let currentSpeed = shelfPausedRef.current ? 0 : 15;
    const baseSpeed = 15;

    const tick = (now) => {
      const dt = Math.min(now - lastTime, 64);
      lastTime = now;

      const targetSpeed = shelfPausedRef.current ? 0 : baseSpeed;
      currentSpeed += (targetSpeed - currentSpeed) * Math.min(1, dt * 0.0045);

      if (now < manualOverrideUntilRef.current || currentSpeed <= 0.05) {
        virtualScroll = el.scrollLeft;
        rafId = requestAnimationFrame(tick);
        return;
      }

      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll > 0) {
        virtualScroll += (currentSpeed * scrollDirRef.current * dt) / 1000;
        if (virtualScroll >= maxScroll) {
          virtualScroll = maxScroll;
          scrollDirRef.current = -1;
        } else if (virtualScroll <= 0) {
          virtualScroll = 0;
          scrollDirRef.current = 1;
        }
        el.scrollLeft = virtualScroll;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReduced, autoScroll]);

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
    manualOverrideUntilRef.current = performance.now() + 550;
    shelfRef.current.scrollBy({ left: dir * 336, behavior: "smooth" });
  };

  const activeLayer = layers[activeLayerIdx];
  const projectCategories = [
    "All",
    ...Array.from(new Set(SITE_DATA.collections.map((c) => c.category))),
  ];
  const visibleProjects =
    activeCategory === "All"
      ? SITE_DATA.collections
      : SITE_DATA.collections.filter((c) => c.category === activeCategory);

  const handleCategorySelect = (category) => {
    setActiveCategory(category);
    scrollDirRef.current = 1;
    if (shelfRef.current) {
      shelfRef.current.scrollLeft = 0;
    }
  };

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
              <button
                type="button"
                className={styles.avatarBtn}
                onClick={() => setPicOpen(true)}
                aria-label="Open profile photo preview"
              >
                <img
                  src="/images/profile.jpg"
                  alt="Prakash Chakali"
                  className={styles.avatarRound}
                />
              </button>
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

            <div className={styles.codingProfilesRow}>
              <a
                href={SITE_DATA.person.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.codingBadgeLink}
                aria-label={`LeetCode profile (${leetcodeSolved} solved)`}
                title={`LeetCode (${leetcodeSolved} solved)`}
              >
                <img src="/icons/leetcode.svg" alt="LeetCode" className={styles.codingLogo} />
                <span>{leetcodeSolved}</span>
              </a>

              <a
                href={SITE_DATA.person.links.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.codingBadgeLink}
                aria-label="HackerRank profile (59 solved)"
                title="HackerRank (59 solved)"
              >
                <img src="/icons/hackerrank.svg" alt="HackerRank" className={styles.codingLogo} />
                <span>59</span>
              </a>

              <a
                href={SITE_DATA.person.links.takeuforward}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.codingBadgeLink}
                aria-label="takeUforward profile (121 solved)"
                title="takeUforward (121 solved)"
              >
                <img src="/icons/takeuforward.svg" alt="takeUforward" className={styles.codingLogo} />
                <span>121</span>
              </a>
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
              <span>Projects. </span>
              <span className={styles.shelfMuted}>Take a look at what I&apos;ve built, right now.</span>
            </h2>
            <div className={styles.shelfControls}>
              <button
                type="button"
                className={styles.pauseBtn}
                onClick={() => setAutoScroll((v) => !v)}
              >
                {autoScroll ? "Pause" : "Play"}
              </button>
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

          <div className={styles.filterPills} role="group" aria-label="Filter projects by category">
            {projectCategories.map((category) => {
              const count =
                category === "All"
                  ? SITE_DATA.collections.length
                  : SITE_DATA.collections.filter((c) => c.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={activeCategory === category}
                  className={`${styles.filterPill} ${
                    activeCategory === category ? styles.filterPillActive : ""
                  }`}
                  onClick={() => handleCategorySelect(category)}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={shelfRef}
          className={`${styles.horizontalShelf} ${
            autoScroll && !prefersReduced ? styles.horizontalShelfRolling : ""
          }`}
          onMouseEnter={() => setShelfPaused(true)}
          onMouseLeave={() => setShelfPaused(false)}
          onFocus={() => setShelfPaused(true)}
          onBlur={() => setShelfPaused(false)}
        >
          {visibleProjects.map((item) => {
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

                <Link
                  to={`/work/${item.id}`}
                  className={styles.cardMedia}
                  aria-label={`${item.title} case study`}
                >
                  <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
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
                {stackExpanded ? "Hide stack" : "Show stack"}
              </button>
              <Link to="/stack" className={styles.blueLink}>
                Open full page &rsaquo;
              </Link>
            </div>
          </div>

          {stackExpanded ? (
            <div className={styles.compactStackGrid}>
              {SITE_DATA.skills.map((group) => (
                <div key={group.category} className={styles.compactStackCard}>
                  <h3 className={styles.compactStackTitle}>{group.category}</h3>
                  <div className={styles.compactStackPills}>
                    {group.items.map((item) => (
                      <span key={item.name} className={styles.compactPill}>
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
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
            <div className={styles.certGrid}>
              {SITE_DATA.about.certifications.map((cert) => (
                <div key={cert.title} className={styles.certCard}>
                  <img
                    src={cert.image}
                    alt={cert.issuer}
                    className={styles.certImg}
                    loading="lazy"
                  />
                  <div className={styles.certBody}>
                    <strong className={styles.certTitle}>{cert.title}</strong>
                    <span className={styles.certIssuer}>{cert.issuer}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.appleCard} style={{ marginTop: "1.25rem" }}>
            <div className={styles.expHead}>
              <div>
                <p className={styles.cardEyebrow}>MORE ON GITHUB · ADDITIONAL REPOSITORIES</p>
                <h3 className={styles.cardTitle}>
                  @Chakaliprakash{" "}
                  {ghProfile ? `(${ghProfile.public_repos} Public Repositories)` : "(18 Public Repositories)"}
                </h3>
                <p className={styles.cardSub}>
                  Additional repositories beyond the featured projects above.
                </p>
              </div>
              <div className={styles.ghHeaderActions}>
                <a
                  href={SITE_DATA.person.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.cardActionLink}
                >
                  LinkedIn &rsaquo;
                </a>
                <a
                  href={SITE_DATA.person.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryPill}
                >
                  Open GitHub &rsaquo;
                </a>
              </div>
            </div>
            <div className={styles.ghRepoGrid}>
              {(ghRepos.length > 0
                ? ghRepos
                : SITE_DATA.otherGithubRepos.map((r) => ({
                    id: r.name,
                    name: r.title,
                    description: r.description,
                    language: r.language,
                    html_url: r.html_url,
                  }))
              ).map((repo) => (
                <a
                  key={repo.id || repo.name}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.ghRepoCard}
                >
                  <div className={styles.ghRepoTop}>
                    <strong className={styles.ghRepoName}>{repo.name}</strong>
                    {repo.language ? <span className={styles.ghRepoLang}>{repo.language}</span> : null}
                  </div>
                  <p className={styles.ghRepoDesc}>{repo.description}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {picOpen ? (
        <div
          className={styles.picModalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Profile photo preview"
          onClick={() => setPicOpen(false)}
        >
          <div className={styles.picModalCard} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.picModalClose}
              onClick={() => setPicOpen(false)}
              aria-label="Close profile photo preview"
            >
              &times;
            </button>
            <img
              src="/images/profile.jpg"
              alt="Prakash Chakali"
              className={styles.picModalImg}
            />
            <div className={styles.picModalMeta}>
              <p className={styles.picModalName}>{SITE_DATA.person.name}</p>
              <p className={styles.picModalSub}>{SITE_DATA.person.role} · {SITE_DATA.person.location}</p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
