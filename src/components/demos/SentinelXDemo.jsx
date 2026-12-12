import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const THRESHOLD = 3;

export default function SentinelXDemo() {
  const prefersReduced = useReducedMotion();
  const [attempts, setAttempts] = useState(0);
  const [alertCount, setAlertCount] = useState(0);

  const triggerFailedLogin = () => {
    const next = attempts + 1;
    setAttempts(next);
    if (next >= THRESHOLD && alertCount === 0) {
      setAlertCount(1);
    }
  };

  const reset = () => {
    setAttempts(0);
    setAlertCount(0);
  };

  return (
    <div className="demo-box">
      <div className="demo-bar">
        <span className="demo-label">Front-end simulation</span>
        <span className="demo-sub">Alert deduplication</span>
      </div>

      <div className="demo-state-row">
        <span>Failed logins: {attempts} / {THRESHOLD}</span>
        <span>Active alerts: {alertCount}</span>
      </div>

      <div className="demo-controls">
        <button type="button" className="demo-btn" onClick={triggerFailedLogin}>
          Simulate failed login
        </button>
        {attempts > 0 ? (
          <button type="button" className="demo-btn-ghost" onClick={reset}>
            Reset
          </button>
        ) : null}
      </div>

      {alertCount > 0 ? (
        <motion.div
          className="demo-result"
          initial={prefersReduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
        >
          <p className="demo-result-title">
            1 deduplicated alert raised (suppressed {Math.max(0, attempts - THRESHOLD)} repeat events)
          </p>
          <p className="demo-result-meta">
            Redis TTL window groups repeated failures for the same actor into one incident.
          </p>
        </motion.div>
      ) : (
        <p className="demo-footnote">
          Trigger {THRESHOLD} failed logins to observe threshold detection and deduplication.
        </p>
      )}
    </div>
  );
}
