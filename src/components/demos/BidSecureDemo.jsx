import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export default function BidSecureDemo() {
  const prefersReduced = useReducedMotion();
  const [version, setVersion] = useState(14);
  const [highestBid, setHighestBid] = useState(4200);
  const [raceResult, setRaceResult] = useState(null);

  const fireConcurrentBids = () => {
    const nextVersion = version + 1;
    const nextBid = highestBid + 250;
    setVersion(nextVersion);
    setHighestBid(nextBid);
    setRaceResult({
      attemptA: {
        bidder: "Bidder #104",
        amount: nextBid,
        readVersion: version,
        status: "200 OK — Committed",
        detail: `@Version updated ${version} -> ${nextVersion}`,
        ok: true,
      },
      attemptB: {
        bidder: "Bidder #209",
        amount: nextBid,
        readVersion: version,
        status: "409 Conflict — Rejected",
        detail: `Stale @Version ${version} detected by OptimisticLockException`,
        ok: false,
      },
    });
  };

  return (
    <div className="demo-box">
      <div className="demo-bar">
        <span className="demo-label">Front-end simulation</span>
        <span className="demo-sub">Optimistic locking</span>
      </div>

      <div className="demo-state-row">
        <span>Auction #842</span>
        <span>Current bid: {highestBid}</span>
        <span>@Version: {version}</span>
      </div>

      <div className="demo-controls">
        <button type="button" className="demo-btn" onClick={fireConcurrentBids}>
          Fire two bids at once
        </button>
        {raceResult ? (
          <button
            type="button"
            className="demo-btn-ghost"
            onClick={() => setRaceResult(null)}
          >
            Clear
          </button>
        ) : null}
      </div>

      {raceResult ? (
        <motion.div
          className="demo-race-grid"
          initial={prefersReduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
        >
          {[raceResult.attemptA, raceResult.attemptB].map((tx) => (
            <div key={tx.bidder} className={`demo-tx ${tx.ok ? "is-ok" : "is-conflict"}`}>
              <div className="demo-tx-head">
                <strong>{tx.bidder}</strong>
                <span>{tx.status}</span>
              </div>
              <p className="demo-tx-meta">{tx.detail}</p>
            </div>
          ))}
        </motion.div>
      ) : (
        <p className="demo-footnote">
          Simulates two requests reading @Version {version} simultaneously.
        </p>
      )}
    </div>
  );
}
