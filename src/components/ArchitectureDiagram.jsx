import { motion } from "motion/react";
import { useCapabilities } from "../hooks/useCapabilities";
import styles from "./ArchitectureDiagram.module.css";

export default function ArchitectureDiagram({ nodes, fg }) {
  const { prefersReduced } = useCapabilities();

  return (
    <div className={styles.wrap} aria-label="System architecture diagram">
      <div className={styles.nodes}>
        {nodes.map((node, idx) => (
          <div key={node.label} className={styles.step}>
            <div className={styles.node}>
              <p className={styles.nodeLabel}>{node.label}</p>
              <p className={styles.nodeSub}>{node.sub}</p>
            </div>
            {idx < nodes.length - 1 ? (
              <svg
                className={styles.arrow}
                viewBox="0 0 48 16"
                fill="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M2 8 H44 M38 3 L45 8 L38 13"
                  stroke={fg}
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={prefersReduced ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: prefersReduced ? 0 : 0.55, delay: idx * 0.14 }}
                />
              </svg>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
