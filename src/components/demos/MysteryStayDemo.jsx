import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const MASKED_ROOMS = [
  {
    id: "suite-402",
    maskedTitle: "Masked Executive Suite",
    zone: "HITEC City Zone · 4-Star",
    rate: "-38% unpublished rate",
    revealedHotel: "Novotel HITEC City — Executive Wing",
    bookingCode: "MS-8492",
  },
  {
    id: "deluxe-218",
    maskedTitle: "Masked Business Deluxe",
    zone: "Banjara Hills Zone · 5-Star",
    rate: "-32% unpublished rate",
    revealedHotel: "Taj Krishna — Deluxe Garden Room",
    bookingCode: "MS-6104",
  },
];

export default function MysteryStayDemo() {
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState(MASKED_ROOMS[0].id);
  const [revealedId, setRevealedId] = useState(null);

  const selectedRoom = MASKED_ROOMS.find((r) => r.id === selectedId) || MASKED_ROOMS[0];
  const isRevealed = revealedId === selectedRoom.id;

  return (
    <div className="demo-box">
      <div className="demo-bar">
        <span className="demo-label">Front-end simulation</span>
        <span className="demo-sub">Masked booking workflow</span>
      </div>

      <div className="demo-list" role="radiogroup" aria-label="Select a masked room">
        {MASKED_ROOMS.map((room) => {
          const active = room.id === selectedId;
          return (
            <button
              key={room.id}
              type="button"
              role="radio"
              aria-checked={active}
              className={`demo-option ${active ? "is-selected" : ""}`}
              onClick={() => {
                setSelectedId(room.id);
                setRevealedId(null);
              }}
            >
              <div>
                <p className="demo-option-title">{room.maskedTitle}</p>
                <p className="demo-option-meta">{room.zone}</p>
              </div>
              <span className="demo-option-tag">{room.rate}</span>
            </button>
          );
        })}
      </div>

      <div className="demo-controls">
        <button
          type="button"
          className="demo-btn"
          onClick={() => setRevealedId(selectedRoom.id)}
        >
          {isRevealed ? "Booking confirmed" : "Book masked room"}
        </button>
        {isRevealed ? (
          <button
            type="button"
            className="demo-btn-ghost"
            onClick={() => setRevealedId(null)}
          >
            Reset
          </button>
        ) : null}
      </div>

      {isRevealed ? (
        <motion.div
          className="demo-result"
          initial={prefersReduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
        >
          <p className="demo-result-title">Property revealed: {selectedRoom.revealedHotel}</p>
          <p className="demo-result-meta">
            Reservation {selectedRoom.bookingCode} locked · Identity hidden until confirmation.
          </p>
        </motion.div>
      ) : (
        <p className="demo-footnote">
          Property identity stays masked until the simulated booking is confirmed.
        </p>
      )}
    </div>
  );
}
