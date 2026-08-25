import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { taxonomyData } from "../data";

/* Small stroke icons, one per Bloom's level. */
const icon = (path) =>
  function Icon({ size = 20 }) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {path}
      </svg>
    );
  };

const ICONS = {
  Remember: icon(<><path d="M6 4h9a2 2 0 0 1 2 2v14l-6.5-3.5L4 20V6a2 2 0 0 1 2-2z" /></>),
  Understand: icon(<><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.45.9 1.15.9 1.9V16h5.4v-.3c0-.75.3-1.45.9-1.9A6 6 0 0 0 12 3z" /></>),
  Apply: icon(<><path d="M14.7 6.3a4 4 0 0 0-5.5 5.5L3 18v3h3l6.2-6.2a4 4 0 0 0 5.5-5.5l-2.6 2.6-2-2 2.6-2.6z" /></>),
  Analyze: icon(<><path d="M4 19h16M7 19v-6M12 19V9M17 19v-3" /></>),
  Evaluate: icon(<><path d="M12 3l7 3v6c0 5-3 8-7 9-4-1-7-4-7-9V6l7-3z" /><path d="M9.5 12l1.8 1.8L15 10" /></>),
  Create: icon(<><path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6L12 3z" /></>),
};

const CopyIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

/* Rendered top → bottom. Widths shrink going up so the stack reads as an
   ascending pyramid — the classic Bloom's shape: broad foundational thinking
   at the base, narrowing toward complex, higher-order thinking at the top. */
const order = [
  { level: "Create", pct: 46 },
  { level: "Evaluate", pct: 58 },
  { level: "Analyze", pct: 70 },
  { level: "Apply", pct: 82 },
  { level: "Understand", pct: 91 },
  { level: "Remember", pct: 100 },
];

const stepNumber = { Remember: 1, Understand: 2, Apply: 3, Analyze: 4, Evaluate: 5, Create: 6 };

export default function BloomSection() {
  const [active, setActive] = useState("Apply");
  const [copied, setCopied] = useState(false);
  const data = taxonomyData[active];
  const ActiveIcon = ICONS[active];

  const handleCopy = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(data.sample).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section className="section" id="learning-levels" style={{ background: "var(--bg-body)" }}>
      <div className="wrap">
        <div className="section-head animated-list-item">
          <h2>
            Interactive{" "}
            <span className="term-tip" style={{ color: "#3b82f6", borderBottom: "1px dashed #3b82f6" }}>
              Learning Levels
              <span className="tip-box" style={{ WebkitTextFillColor: "#f8fafc" }}>Bloom's Taxonomy — a framework classifying learning goals from basic recall to advanced creation.</span>
            </span>
          </h2>
          <p>Click on each level to explore sample questions and understand how our AI aligns with educational standards</p>
        </div>

        <div className="bloom-widget animated-list-item">
          <div className="bloom-pyramid">
            {order.map(({ level, pct }) => {
              const Icon = ICONS[level];
              const isActive = active === level;
              return (
                <div
                  key={level}
                  onClick={() => setActive(level)}
                  className={`bloom-step${isActive ? " active" : ""}`}
                  style={{ width: `${pct}%` }}
                >
                  <span className="bloom-step-icon"><Icon size={17} /></span>
                  <span className="bloom-step-label">{level}</span>
                  <span className="bloom-step-num">{stepNumber[level]}</span>
                </div>
              );
            })}
          </div>

          <div className="bloom-detail">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                <div className="bloom-detail-top">
                  <span className="bloom-detail-icon"><ActiveIcon size={24} /></span>
                  <button type="button" className="bloom-detail-copy" onClick={handleCopy}>
                    {copied ? "Copied!" : "Copy Question"} <CopyIcon />
                  </button>
                </div>

                <h3>{data.title}</h3>
                <p className="bloom-detail-sub">{data.subtitle}</p>

                <div className="bloom-detail-verbs">
                  {data.verbs.map((v) => (
                    <span className="bloom-detail-verb" key={v}>{v}</span>
                  ))}
                </div>

                <div className="bloom-detail-sample">
                  <div className="label">Sample Question</div>
                  <div className="text">{data.sample}</div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}