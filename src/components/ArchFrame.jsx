import { useState } from "react";
import { motion } from "motion/react";
import { useCapabilities } from "../hooks/useCapabilities";
import styles from "./ArchFrame.module.css";

export default function ArchFrame({
  src = "/images/profile.jpg",
  alt = "Prakash Chakali",
  tint = "#5B2A4E",
  ink = "#F2B6C6",
  monogram = "PC",
  caption = "Hyderabad, India",
}) {
  const { prefersReduced } = useCapabilities();
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.figure
      className={styles.frame}
      style={{ "--frame-tint": tint, "--frame-ink": ink }}
      initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: prefersReduced ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.arch}>
        {!imgFailed ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className={styles.image}
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className={styles.placeholder} aria-label={alt}>
            <span className={styles.monogram}>{monogram}</span>
            <span className={styles.caption}>{caption}</span>
          </div>
        )}
      </div>
    </motion.figure>
  );
}
