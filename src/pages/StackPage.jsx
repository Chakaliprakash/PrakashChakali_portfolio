import { useState } from "react";
import { SITE_DATA } from "../data/portfolio";
import PageMeta from "../components/PageMeta";
import styles from "./Pages.module.css";

export default function StackPage() {
  const [selectedProject, setSelectedProject] = useState("all");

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

        <div className={styles.workCards}>
          {SITE_DATA.skills.map((group) => {
            const items =
              selectedProject === "all"
                ? group.items
                : group.items.filter((i) => i.projects.includes(selectedProject));
            if (!items.length) return null;

            return (
              <div key={group.category} className={styles.credBox}>
                <h2 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>{group.category}</h2>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {items.map((item) => (
                    <span
                      key={item.name}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        padding: "0.375rem 0.75rem",
                        borderRadius: "999px",
                        backgroundColor: "var(--apple-bg)",
                        fontSize: "0.875rem",
                        fontWeight: 500,
                      }}
                    >
                      <span
                        style={{
                          width: "10px",
                          height: "10px",
                          borderRadius: "3px",
                          backgroundColor: item.swatch,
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
