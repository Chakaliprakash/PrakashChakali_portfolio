import { lazy, Suspense, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SITE_DATA } from "../data/portfolio";
import "./Lookbook.css";

const DEMO_MAP = {
  mysterystay: lazy(() => import("./demos/MysteryStayDemo")),
  bidsecure: lazy(() => import("./demos/BidSecureDemo")),
  minidb: lazy(() => import("./demos/MiniDBDemo")),
  sentinelx: lazy(() => import("./demos/SentinelXDemo")),
  citewise: lazy(() => import("./demos/CiteWiseDemo")),
};

export default function Lookbook() {
  const prefersReduced = useReducedMotion();
  const collections = SITE_DATA.collections;
  const [activeIndex, setActiveIndex] = useState(0);

  const active = collections[activeIndex];
  const DemoComponent = DEMO_MAP[active.id];

  const goTo = (idx) => {
    const next = (idx + collections.length) % collections.length;
    setActiveIndex(next);
  };

  return (
    <section id="lookbook" className="lookbook-section" aria-label="Backend project lookbook">
      <div className="lookbook-layout">
        {/* Swatch Index (Side on Desktop, Sticky Top Bar on Mobile) */}
        <aside className="swatch-rail" aria-label="Collection swatch index">
          <div className="swatch-rail-inner">
            <p className="swatch-rail-title">Collections</p>
            <div className="swatch-list" role="tablist" aria-label="Select a project collection">
              {collections.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`swatch-tab ${isSelected ? "is-selected" : ""}`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <span className="swatch-pair" aria-hidden="true">
                      <span style={{ backgroundColor: item.bg }} />
                      <span style={{ backgroundColor: item.fg }} />
                    </span>
                    <span className="swatch-name">{item.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Full-Screen Colour Field */}
        <div
          className="lookbook-stage"
          style={{
            "--col-bg": active.bg,
            "--col-fg": active.fg,
            "--col-surface": active.surface,
            "--col-border": active.border,
          }}
        >
          <AnimatePresence mode="wait">
            <motion.article
              key={active.id}
              className="collection-sheet"
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, clipPath: "inset(0 0 100% 0)" }
              }
              animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, clipPath: "inset(100% 0 0 0)" }
              }
              transition={{ duration: prefersReduced ? 0.01 : 0.36, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="collection-inner">
                <div className="collection-copy">
                  <div className="collection-head">
                    <span className="collection-subtitle">{active.subtitle}</span>
                    {active.status ? (
                      <span className="collection-status">{active.status}</span>
                    ) : null}
                  </div>

                  <h2 className="collection-title">{active.title}</h2>

                  <div className="collection-narrative">
                    <p>
                      <strong>Problem:</strong> {active.problem}
                    </p>
                    <p>
                      <strong>Solution:</strong> {active.solution}
                    </p>
                  </div>

                  <ul className="collection-stack" aria-label={`${active.title} technology stack`}>
                    {active.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>

                  <div className="collection-links">
                    <a
                      className="collection-btn-primary"
                      href={active.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub repository
                    </a>
                    {active.liveUrl ? (
                      <a
                        className="collection-btn-secondary"
                        href={active.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live demo
                      </a>
                    ) : null}
                  </div>

                  <div className="collection-pager">
                    <button
                      type="button"
                      className="pager-btn"
                      onClick={() => goTo(activeIndex - 1)}
                    >
                      Previous
                    </button>
                    <span className="pager-status">
                      {activeIndex + 1} of {collections.length}
                    </span>
                    <button
                      type="button"
                      className="pager-btn"
                      onClick={() => goTo(activeIndex + 1)}
                    >
                      Next
                    </button>
                  </div>
                </div>

                <div className="collection-demo">
                  <Suspense fallback={<div className="demo-loading">Loading simulation...</div>}>
                    <DemoComponent />
                  </Suspense>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
