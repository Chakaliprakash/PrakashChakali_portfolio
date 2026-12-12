import { motion } from "motion/react";
import { useCapabilities } from "../hooks/useCapabilities";

export default function WordReveal({ as = "h2", text, className = "" }) {
  const { prefersReduced } = useCapabilities();
  const Tag = as;

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  const words = text.split(" ");

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", marginRight: "0.24em" }}
        >
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "105%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.45,
              delay: idx * 0.035,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
