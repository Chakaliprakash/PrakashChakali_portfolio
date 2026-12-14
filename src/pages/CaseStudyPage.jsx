import { lazy, Suspense } from "react";
import { Link, useParams } from "react-router-dom";
import { SITE_DATA } from "../data/portfolio";
import PageMeta from "../components/PageMeta";
import ProjectMedia from "../components/ProjectMedia";
import ArchitectureDiagram from "../components/ArchitectureDiagram";
import NotFoundPage from "./NotFoundPage";
import "../components/Lookbook.css";
import styles from "./Pages.module.css";

const DEMO_MAP = {
  mysterystay: lazy(() => import("../components/demos/MysteryStayDemo")),
  bidsecure: lazy(() => import("../components/demos/BidSecureDemo")),
  minidb: lazy(() => import("../components/demos/MiniDBDemo")),
  sentinelx: lazy(() => import("../components/demos/SentinelXDemo")),
  citewise: lazy(() => import("../components/demos/CiteWiseDemo")),
};

export default function CaseStudyPage() {
  const { slug } = useParams();
  const project = SITE_DATA.collections.find((c) => c.id === slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const DemoComponent = DEMO_MAP[project.id];

  return (
    <div
      style={{
        "--col-bg": "#F5F5F7",
        "--col-fg": "#1D1D1F",
        "--col-surface": "#FFFFFF",
        "--col-border": "#D2D2D7",
      }}
    >
      <PageMeta
        title={`${project.title} — Case Study | Prakash Chakali`}
        description={project.solution}
      />

      <section className={styles.caseHero}>
        <div className={`container ${styles.caseGrid}`}>
          <div>
            <p style={{ color: "var(--apple-ink-muted)", fontSize: "0.875rem" }}>
              <Link to="/work" style={{ color: "var(--apple-blue)" }}>
                Projects
              </Link>{" "}
              / {project.subtitle}
              {project.status ? ` · ${project.status}` : ""}
            </p>
            <h1 className={styles.caseTitle}>{project.title}</h1>
            <p style={{ fontSize: "1.0625rem", color: "var(--apple-ink-muted)", marginBottom: "1.5rem" }}>
              {project.solution}
            </p>
            <div className={styles.workCardLinks}>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.workCardBtn}
              >
                GitHub repository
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
          </div>

          <ProjectMedia
            src={project.image}
            alt={project.title}
            bg={project.surface}
            fg={project.fg}
            title={project.title}
            cursorLabel={project.title}
          />
        </div>
      </section>

      <section className={`container ${styles.caseBody}`}>
        <div className={styles.caseTwoCol}>
          <div className={styles.caseBlock}>
            <h2>Problem</h2>
            <p style={{ color: "var(--apple-ink-muted)" }}>{project.problem}</p>
          </div>
          <div className={styles.caseBlock}>
            <h2>Key engineering decisions</h2>
            <ul className={styles.decisions}>
              {project.decisions.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.caseBlock}>
          <h2>Architecture flow</h2>
          <ArchitectureDiagram nodes={project.architectureNodes} fg="#1D1D1F" />
        </div>

        {DemoComponent ? (
          <div className={styles.caseBlock}>
            <h2>Interactive simulation</h2>
            <Suspense fallback={<p>Loading simulation...</p>}>
              <DemoComponent />
            </Suspense>
          </div>
        ) : (
          <div className={styles.caseBlock}>
            <h2>Repository &amp; deployment</h2>
            <p style={{ color: "var(--apple-ink-muted)" }}>
              Explore the complete implementation on GitHub{project.liveUrl ? " or launch the live deployment." : "."}
            </p>
            <div className={styles.workCardLinks}>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.workCardBtn}
              >
                Open GitHub repository
              </a>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.workCardBtnSecondary}
                >
                  Open live demo
                </a>
              ) : null}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
