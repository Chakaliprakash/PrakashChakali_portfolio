import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { SITE_DATA } from "../data/portfolio";
import { useCapabilities } from "../hooks/useCapabilities";
import ArchFrame from "./ArchFrame";
import MagneticButton from "./MagneticButton";
import styles from "./Hero.module.css";

export default function Hero() {
  const { prefersReduced, allowHeavyMotion } = useCapabilities();
  const sectionRef = useRef(null);
  const layers = SITE_DATA.requestTraceLayers;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTracing, setIsTracing] = useState(false);
  const timerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 64]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const sendRequest = () => {
    if (timerRef.current) clearInterval(timerRef.current);

    if (prefersReduced) {
      setActiveIndex(layers.length - 1);
      setIsTracing(false);
      return;
    }

    setIsTracing(true);
    setActiveIndex(0);
    let step = 0;

    timerRef.current = setInterval(() => {
      step += 1;
      if (step >= layers.length) {
        clearInterval(timerRef.current);
        timerRef.current = null;
        setIsTracing(false);
        return;
      }
      setActiveIndex(step);
    }, 480);
  };

  const activeLayer = layers[activeIndex];

  return (
    <section ref={sectionRef} className={styles.hero}>
      <div
        className={styles.bgPhoto}
        style={{ backgroundImage: "url(/images/hero.jpg)" }}
        aria-hidden="true"
      />
      <motion.div
        className={styles.parallaxBand}
        style={allowHeavyMotion ? { y: bgY } : undefined}
        aria-hidden="true"
      />

      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.meta}>
            {SITE_DATA.person.name} · {SITE_DATA.person.location}
          </p>

          <h1 className={styles.headline}>
            {SITE_DATA.person.headlineLines.map((line, idx) => (
              <span key={line} className={styles.lineMask}>
                <motion.span
                  className={styles.lineInner}
                  initial={prefersReduced ? false : { y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.6,
                    delay: prefersReduced ? 0 : 0.1 + idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <p className={styles.lead}>{SITE_DATA.person.heroLine}</p>

          <div className={styles.actions}>
            <MagneticButton type="button" variant="ink" onClick={sendRequest}>
              {isTracing ? "Tracing request..." : "Send a request"}
            </MagneticButton>
            <MagneticButton
              as="a"
              variant="paper"
              href={SITE_DATA.person.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume PDF
            </MagneticButton>
          </div>
        </div>

        <div className={styles.archCol}>
          <ArchFrame
            src="/images/profile.jpg"
            alt="Prakash Chakali"
            tint="#5B2A4E"
            ink="#F2B6C6"
          />
        </div>
      </div>

      {/* Glowing Request Pipeline */}
      <div className={`container ${styles.pipelineWrap}`}>
        <div className={styles.pipelineBox} aria-label="Interactive backend request pipeline">
          <div className={styles.pipelineHead}>
            <span className={styles.pipelineTitle}>Live request flow</span>
            <span className={styles.pipelineHint}>Click any layer or press Send a request</span>
          </div>

          <ol className={styles.pipelineLayers}>
            {layers.map((layer, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={layer.id}>
                  <button
                    type="button"
                    className={`${styles.layerBtn} ${isActive ? styles.layerActive : ""}`}
                    style={{
                      "--layer-bg": layer.swatch,
                      "--layer-fg": layer.ink,
                    }}
                    onClick={() => {
                      if (timerRef.current) clearInterval(timerRef.current);
                      setIsTracing(false);
                      setActiveIndex(index);
                    }}
                    aria-pressed={isActive}
                  >
                    <span className={styles.layerDot} aria-hidden="true" />
                    <span>{layer.name}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          <motion.div
            key={activeLayer.id}
            className={styles.inspector}
            style={{ backgroundColor: activeLayer.swatch, color: activeLayer.ink }}
            initial={prefersReduced ? false : { opacity: 0.75, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <strong>{activeLayer.name}</strong>
            <span>{activeLayer.explanation}</span>
            <code>{activeLayer.payload}</code>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
