import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SITE_DATA } from "../data/portfolio";
import { useCapabilities } from "../hooks/useCapabilities";
import styles from "./Preloader.module.css";

const SESSION_KEY = "lookbook_preloader_seen";

export default function Preloader() {
  const { prefersReduced } = useCapabilities();
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    return !sessionStorage.getItem(SESSION_KEY);
  });

  useEffect(() => {
    if (!visible) return;
    if (prefersReduced) {
      sessionStorage.setItem(SESSION_KEY, "1");
      setVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      sessionStorage.setItem(SESSION_KEY, "1");
      setVisible(false);
    }, 1650);

    return () => clearTimeout(timer);
  }, [visible, prefersReduced]);

  const skip = () => {
    sessionStorage.setItem(SESSION_KEY, "1");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className={styles.overlay}
          role="dialog"
          aria-label="Lookbook opening"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
        >
          <div className={styles.fan} aria-hidden="true">
            {SITE_DATA.collections.map((c, idx) => (
              <motion.div
                key={c.id}
                className={styles.swatch}
                style={{ backgroundColor: c.bg, color: c.fg }}
                initial={{ rotate: 0, y: 20, opacity: 0 }}
                animate={{
                  rotate: (idx - 2) * 11,
                  y: Math.abs(idx - 2) * 6,
                  opacity: 1,
                }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span>{c.title}</span>
              </motion.div>
            ))}
          </div>
          <p className={styles.title}>The Backend Lookbook</p>
          <button type="button" className={styles.skip} onClick={skip}>
            Skip
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
