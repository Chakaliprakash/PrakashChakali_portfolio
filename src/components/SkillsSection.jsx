import { useState } from "react";
import { SITE_DATA } from "../data/portfolio";

export default function SkillsSection() {
  const [selectedProject, setSelectedProject] = useState("all");

  const projectFilters = [
    { id: "all", label: "All skills" },
    ...SITE_DATA.collections.map((c) => ({ id: c.id, label: c.title })),
  ];

  return (
    <section id="skills" className="editorial-section">
      <div className="container">
        <div className="section-head">
          <h2>Skills and capabilities</h2>
          <p className="section-lead">
            Filter by project collection to see where each language, framework, or database is applied.
          </p>
        </div>

        <div className="skill-filters" role="group" aria-label="Filter skills by project">
          {projectFilters.map((filter) => {
            const active = selectedProject === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={active}
                className={`filter-chip ${active ? "is-active" : ""}`}
                onClick={() => setSelectedProject(filter.id)}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="skills-categories">
          {SITE_DATA.skills.map((group) => {
            const visibleItems =
              selectedProject === "all"
                ? group.items
                : group.items.filter((item) => item.projects.includes(selectedProject));

            if (!visibleItems.length) return null;

            return (
              <div key={group.category} className="skill-category-block">
                <h3 className="skill-category-title">{group.category}</h3>
                <ul className="swatch-grid">
                  {visibleItems.map((item) => (
                    <li key={item.name} className="skill-swatch-card">
                      <span
                        className="skill-swatch-chip"
                        style={{ backgroundColor: item.swatch }}
                        aria-hidden="true"
                      />
                      <span className="skill-swatch-name">{item.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
