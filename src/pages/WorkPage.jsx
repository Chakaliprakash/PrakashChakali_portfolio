import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { SITE_DATA } from "../data/portfolio";
import { useCapabilities } from "../hooks/useCapabilities";
import PageMeta from "../components/PageMeta";
import WordReveal from "../components/WordReveal";
import ProjectMedia from "../components/ProjectMedia";
import styles from "./Pages.module.css";

export default function WorkPage() {
  const { prefersReduced } = useCapabilities();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    ...Array.from(new Set(SITE_DATA.collections.map((c) => c.category))),
  ];

  const filtered =
    selectedCategory === "All"
      ? SITE_DATA.collections
      : SITE_DATA.collections.filter((c) => c.category === selectedCategory);

  return (
    <section className={styles.band}>
      <PageMeta
        title="Work — Prakash Chakali"
        description="Selected backend systems, database internals, cybersecurity platforms, and full-stack applications by Prakash Chakali."
      />

      <div className="container">
        <WordReveal as="h1" text="Projects" className={styles.sectionHeading} />
        <p className={styles.lead}>
          Filter by category, or open any case study for architecture diagrams and live simulations.
        </p>

        <div className={styles.filterBar} role="group" aria-label="Filter projects by category">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            const count =
              cat === "All"
                ? SITE_DATA.collections.length
                : SITE_DATA.collections.filter((c) => c.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                className={`${styles.filterChip} ${active ? styles.filterChipActive : ""}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        <motion.div layout className={styles.workCards}>
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout
                className={styles.workProjectCard}
                style={{ "--card-bg": project.bg, "--card-fg": project.fg }}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: prefersReduced ? 0 : 0.28 }}
              >
                <div className={styles.workCardMeta}>
                  <span>{project.subtitle}</span>
                  {project.status ? <strong>{project.status}</strong> : null}
                </div>

                <h2 className={styles.workCardTitle}>{project.title}</h2>

                <Link to={`/work/${project.id}`} aria-label={`Open ${project.title} case study`}>
                  <ProjectMedia
                    src={project.image}
                    alt={project.title}
                    bg={project.surface}
                    fg={project.fg}
                    title={project.title}
                    cursorLabel="Read case study"
                  />
                </Link>

                <p>{project.problem}</p>

                <div className={styles.workCardLinks}>
                  <Link to={`/work/${project.id}`} className={styles.workCardBtn}>
                    Case study
                  </Link>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.workCardBtnSecondary}
                  >
                    GitHub
                  </a>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.workCardBtnSecondary}
                    >
                      Live demo
                    </a>
                  ) : null}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
