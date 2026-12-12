import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SITE_DATA } from "../data/portfolio";
import { useCapabilities } from "../hooks/useCapabilities";
import WordReveal from "./WordReveal";
import styles from "./SkillSwatches.module.css";

const MARQUEE_ITEMS = [
  "Java 21",
  "Spring Boot",
  "Spring Security",
  "Hibernate",
  "JPA",
  "MySQL",
  "PostgreSQL",
  "Redis",
  "React.js",
  "Docker",
  "Gemini API",
  "DSA",
];

export default function SkillSwatches() {
  const { prefersReduced } = useCapabilities();
  const [selectedProject, setSelectedProject] = useState("all");

  const filters = [
    { id: "all", label: "All skills" },
    ...SITE_DATA.collections.map((c) => ({ id: c.id, label: c.title })),
  ];

  const allSkills = SITE_DATA.skills.flatMap((group) =>
    group.items.map((item) => ({ ...item, category: group.category }))
  );

  const visible =
    selectedProject === "all"
      ? allSkills
      : allSkills.filter((item) => item.projects.includes(selectedProject));

  return (
    <section className={styles.section}>
      {/* Single slow marquee */}
      <div className={styles.marqueeWrap} aria-hidden="true">
        <div className={`marquee-track ${styles.marqueeTrack}`}>
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((label, idx) => (
            <span key={`${label}-${idx}`} className={styles.marqueeItem}>
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className="container">
        <div className={styles.head}>
          <WordReveal text="Skills as colour swatches" className={styles.heading} />
          <p className={styles.lead}>
            Filter by project to see which technologies power each collection.
          </p>
        </div>

        <div className={styles.filters} role="group" aria-label="Filter skills by project">
          {filters.map((f) => {
            const active = f.id === selectedProject;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                className={`${styles.filterBtn} ${active ? styles.activeFilter : ""}`}
                onClick={() => setSelectedProject(f.id)}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <motion.ul layout className={styles.grid}>
          <AnimatePresence mode="popLayout">
            {visible.map((skill, idx) => (
              <motion.li
                key={skill.name}
                layout
                className={styles.card}
                initial={prefersReduced ? false : { opacity: 0, rotateY: -25, scale: 0.94 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, rotateY: 25, scale: 0.94 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.32,
                  delay: prefersReduced ? 0 : Math.min(idx * 0.015, 0.18),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span
                  className={styles.swatch}
                  style={{ backgroundColor: skill.swatch }}
                  aria-hidden="true"
                />
                <div>
                  <p className={styles.name}>{skill.name}</p>
                  <p className={styles.cat}>{skill.category}</p>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
