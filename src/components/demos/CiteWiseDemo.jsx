import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const PASSAGES = [
  {
    id: 1,
    file: "PdfTextExtractor.java",
    chunk: "Chunk 04",
    excerpt: "Extracts page text via Apache PDFBox and splits content into overlapping windows.",
  },
  {
    id: 2,
    file: "RetrievalIndex.java",
    chunk: "Chunk 11",
    excerpt: "Indexes tokens in a Trie and HashMap, then ranks Top-K passages with a PriorityQueue.",
  },
  {
    id: 3,
    file: "GeminiContextService.java",
    chunk: "Chunk 18",
    excerpt: "Grounds the Gemini API prompt on the selected Top-K chunks and attaches source references.",
  },
];

export default function CiteWiseDemo() {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState(1);

  return (
    <div className="demo-box">
      <div className="demo-bar">
        <span className="demo-label">Front-end simulation</span>
        <span className="demo-sub">Click a citation</span>
      </div>

      <p className="demo-cite-answer">
        Uploaded documents are parsed into overlapping chunks{" "}
        <button
          type="button"
          className={`demo-cite-chip ${activeId === 1 ? "is-active" : ""}`}
          onClick={() => setActiveId(1)}
        >
          [1]
        </button>
        , ranked using Trie, HashMap, and PriorityQueue structures{" "}
        <button
          type="button"
          className={`demo-cite-chip ${activeId === 2 ? "is-active" : ""}`}
          onClick={() => setActiveId(2)}
        >
          [2]
        </button>
        , and passed to Gemini for grounded Q&amp;A{" "}
        <button
          type="button"
          className={`demo-cite-chip ${activeId === 3 ? "is-active" : ""}`}
          onClick={() => setActiveId(3)}
        >
          [3]
        </button>
        .
      </p>

      <div className="demo-passages">
        {PASSAGES.map((p) => {
          const isHighlighted = p.id === activeId;
          return (
            <motion.div
              key={p.id}
              className={`demo-passage ${isHighlighted ? "is-highlighted" : ""}`}
              animate={prefersReduced ? undefined : { scale: isHighlighted ? 1.01 : 1 }}
              transition={{ duration: 0.18 }}
            >
              <div className="demo-passage-head">
                <strong>[{p.id}] {p.file}</strong>
                <span>{p.chunk}</span>
              </div>
              <p className="demo-passage-text">{p.excerpt}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
