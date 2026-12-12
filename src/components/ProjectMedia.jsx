import { useState } from "react";
import { motion } from "motion/react";
import { useCapabilities } from "../hooks/useCapabilities";
import styles from "./ProjectMedia.module.css";

export default function ProjectMedia({
  src,
  alt,
  bg,
  fg,
  title,
  cursorLabel = "View",
  revealOnScroll = true,
}) {
  const { prefersReduced, allowHeavyMotion } = useCapabilities();
  const [failed, setFailed] = useState(false);
  const [cursor, setCursor] = useState({ active: false, x: 0, y: 0 });

  const onMove = (e) => {
    if (!allowHeavyMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({
      active: true,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      className={styles.wrap}
      style={{ "--media-bg": bg, "--media-fg": fg }}
      initial={prefersReduced || !revealOnScroll ? false : { clipPath: "inset(0 100% 0 0)" }}
      whileInView={revealOnScroll ? { clipPath: "inset(0 0% 0 0)" } : undefined}
      animate={!revealOnScroll ? { clipPath: "inset(0 0% 0 0)" } : undefined}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: prefersReduced ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={onMove}
      onPointerLeave={() => setCursor((c) => ({ ...c, active: false }))}
    >
      {!failed && src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={styles.img}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className={styles.fallback} aria-label={alt}>
          <span className={styles.fallbackTitle}>{title}</span>
        </div>
      )}

      {allowHeavyMotion && cursor.active ? (
        <span
          className={styles.cursor}
          style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }}
          aria-hidden="true"
        >
          {cursorLabel}
        </span>
      ) : null}
    </motion.div>
  );
}
