import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_DATA } from "../data/portfolio";
import { useCapabilities } from "../hooks/useCapabilities";
import ProjectMedia from "./ProjectMedia";
import WordReveal from "./WordReveal";
import styles from "./FeaturedHorizontal.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedHorizontal() {
  const { allowHeavyMotion } = useCapabilities();
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);
  const collections = SITE_DATA.collections;

  useEffect(() => {
    if (!allowHeavyMotion || !wrapperRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray(".lookbook-panel", trackRef.current);
      if (panels.length < 2) return;

      const tween = gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: wrapperRef.current,
          pin: true,
          scrub: 0.8,
          snap: 1 / (panels.length - 1),
          end: () => `+=${trackRef.current.offsetWidth * (panels.length - 1) * 0.65}`,
          onUpdate: (self) => {
            const idx = Math.min(
              collections.length - 1,
              Math.round(self.progress * (collections.length - 1))
            );
            const active = collections[idx];
            if (wrapperRef.current && active) {
              wrapperRef.current.style.backgroundColor = active.bg;
              wrapperRef.current.style.color = active.fg;
            }
          },
        },
      });

      return () => tween.kill();
    }, wrapperRef);

    return () => ctx.revert();
  }, [allowHeavyMotion, collections]);

  return (
    <section
      ref={wrapperRef}
      className={styles.section}
      style={{
        backgroundColor: collections[0].bg,
        color: collections[0].fg,
      }}
      aria-label="Featured work lookbook"
    >
      <div className={`container ${styles.topBar}`}>
        <WordReveal text="Featured work" className={styles.heading} />
        <Link to="/work" className={styles.allLink}>
          All projects
        </Link>
      </div>

      <div
        ref={trackRef}
        className={`${styles.track} ${allowHeavyMotion ? styles.horizontal : styles.vertical}`}
      >
        {collections.map((item) => (
          <article
            key={item.id}
            className={`lookbook-panel ${styles.panel}`}
            style={{ "--panel-bg": item.bg, "--panel-fg": item.fg }}
          >
            <div
              className={styles.panelBlurBg}
              style={{ backgroundImage: `url(${item.image})` }}
              aria-hidden="true"
            />
            <div className={`container ${styles.panelGrid}`}>
              <div className={styles.panelCopy}>
                <p className={styles.panelSub}>
                  {item.subtitle}
                  {item.status ? ` · ${item.status}` : ""}
                </p>
                <h3 className={styles.panelTitle}>{item.title}</h3>
                <p className={styles.panelProblem}>{item.problem}</p>
                <ul className={styles.stack}>
                  {item.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <div className={styles.panelActions}>
                  <Link to={`/work/${item.id}`} className={styles.caseBtn}>
                    Read case study
                  </Link>
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.repoBtn}
                  >
                    GitHub
                  </a>
                </div>
              </div>

              <Link to={`/work/${item.id}`} className={styles.mediaLink} aria-label={`${item.title} case study`}>
                <ProjectMedia
                  src={item.image}
                  alt={item.title}
                  bg={item.surface}
                  fg={item.fg}
                  title={item.title}
                  cursorLabel="Case study"
                  revealOnScroll={false}
                />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
