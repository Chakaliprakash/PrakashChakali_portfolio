import { useState } from "react";
import { Link } from "react-router-dom";
import { SITE_DATA } from "../data/portfolio";
import PageMeta from "../components/PageMeta";
import styles from "./Pages.module.css";

export default function StackPage() {
  const [selectedProject, setSelectedProject] = useState("all");
  const activeProject =
    selectedProject === "all"
      ? null
      : SITE_DATA.collections.find((c) => c.id === selectedProject);

  return (
    <section className={styles.band}>
      <PageMeta
        title="Technical Stack — Prakash Chakali"
        description="Languages, backend frameworks, databases, security primitives, and tools used by Prakash Chakali."
      />

      <div className="container">
        <h1 className={styles.sectionHeading}>Technical stack</h1>
        <p className={styles.lead}>
          Filter by project to see where each language, framework, or database is applied.
        </p>

        <div className={styles.filterBar} role="group" aria-label="Filter stack by project">
          <button
            type="button"
            className={`${styles.filterChip} ${selectedProject === "all" ? styles.filterChipActive : ""}`}
            onClick={() => setSelectedProject("all")}
          >
            All skills
          </button>
          {SITE_DATA.collections.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`${styles.filterChip} ${selectedProject === c.id ? styles.filterChipActive : ""}`}
              onClick={() => setSelectedProject(c.id)}
            >
              {c.title}
            </button>
          ))}
        </div>

        {activeProject ? (
          <div className={styles.workCardLinks} style={{ marginBottom: "1.25rem" }}>
            <Link to={`/work/${activeProject.id}`} className={styles.workCardBtn}>
              {activeProject.title} case study
            </Link>
            <a
              href={activeProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.workCardBtnSecondary}
            >
              GitHub repository
            </a>
            {activeProject.liveUrl ? (
              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.workCardBtnSecondary}
              >
                Live demo
              </a>
            ) : null}
          </div>
        ) : null}

        <div className={styles.workCards}>
          {SITE_DATA.skills.map((group) => {
            const items =
              selectedProject === "all"
                ? group.items
                : group.items.filter((i) => i.projects.includes(selectedProject));
            if (!items.length) return null;

            return (
              <div key={group.category} className={styles.credBox}>
                <h2 style={{ fontSize: "1.125rem", marginBottom: "0.25rem" }}>{group.category}</h2>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "0.4375rem" }}>
                  {items.map((item) => (
                    <span
                      key={item.name}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        padding: "0.3rem 0.6875rem",
                        borderRadius: "999px",
                        backgroundColor: "var(--apple-bg)",
                        fontSize: "0.8125rem",
                        fontWeight: 500,
                        lineHeight: 1.2,
                      }}
                    >
                      <span
                        style={{
                          width: "9px",
                          height: "9px",
                          borderRadius: "3px",
                          backgroundColor: item.swatch,
                          flexShrink: 0,
                        }}
                        aria-hidden="true"
                      />
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
