import { useRef, useState } from "react";
import { useCapabilities } from "../hooks/useCapabilities";
import styles from "./MagneticButton.module.css";

export default function MagneticButton({
  as = "button",
  variant = "ink",
  className = "",
  children,
  ...props
}) {
  const ref = useRef(null);
  const { allowHeavyMotion } = useCapabilities();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    if (!allowHeavyMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    setOffset({ x, y });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const Tag = as;
  return (
    <Tag
      ref={ref}
      className={`${styles.btn} ${styles[variant] || ""} ${className}`}
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      {...props}
    >
      <span className={styles.fill} aria-hidden="true" />
      <span className={styles.label}>{children}</span>
    </Tag>
  );
}
