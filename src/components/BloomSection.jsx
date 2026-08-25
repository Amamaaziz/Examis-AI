import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { taxonomyData } from "../data";

const levels = ["Remember", "Understand", "Apply", "Analyze", "Evaluate", "Create"];

/* Small stroke icons, one per Bloom's level. Kept inline (no new icon deps),
   matching the style already used across Features.jsx / HowItWorks.jsx. */
const icon = (path) =>
  function Icon({ size = 22 }) {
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
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

const DotsIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.6" /><circle cx="12" cy="12" r="1.6" /><circle cx="19" cy="12" r="1.6" /></svg>
);

export default function BloomSection() {
  const [activeLevel, setActiveLevel] = useState(null);
  const [copied, setCopied] = useState(false);

  const active = activeLevel ? taxonomyData[activeLevel] : null;
  const others = levels.filter((l) => l !== activeLevel);

  const handleBackgroundClick = (e) => {
    if (e.target === e.currentTarget) setActiveLevel(null);
  };

  const handleCopy = (e, level) => {
    e.stopPropagation();
    const text = taxonomyData[level].sample;
    if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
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

        <div className="bloom-carousel animated-list-item" onClick={handleBackgroundClick}>
          <motion.div layout className="bloom-carousel-inner">
            <AnimatePresence mode="popLayout">
              {active && (
                <motion.div
                  key={activeLevel}
                  layoutId={activeLevel}
                  className="bloom-expanded"
                  style={{ background: active.color }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                >
                  <div className="bloom-expanded-top">
                    <div className="bloom-expanded-icon">{ICONS[activeLevel]({ size: 26 })}</div>
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      type="button"
                      className="bloom-copy-btn"
                      onClick={(e) => handleCopy(e, activeLevel)}
                    >
                      {copied ? "Copied!" : "Copy Question"} <CopyIcon />
                    </motion.button>
                  </div>

                  <div className="bloom-expanded-body">
                    <h3>{active.title}</h3>
                    <div className="bloom-subtitle-on-color">{active.subtitle}</div>

                    <div className="bloom-verbs-list">
                      {active.verbs.map((v) => (
                        <span className="bloom-verb-tag on-color" key={v}>{v}</span>
                      ))}
                    </div>

                    <div className="bloom-sample-box on-color">
                      <div className="bloom-sample-label on-color">Sample Question</div>
                      <div className="bloom-sample-text on-color">{active.sample}</div>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="bloom-close-btn"
                    onClick={(e) => { e.stopPropagation(); setActiveLevel(null); }}
                  >
                    Close
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div layout className={`bloom-grid${activeLevel ? " active" : ""}`}>
              {(activeLevel ? others : levels).map((level) => {
                const d = taxonomyData[level];
                const Icon = ICONS[level];
                return (
                  <motion.div
                    key={level}
                    layoutId={level}
                    onClick={(e) => { e.stopPropagation(); setActiveLevel(level); }}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    className="bloom-card"
                    style={{ background: d.color }}
                  >
                    <div className="bloom-card-top">
                      <Icon size={activeLevel ? 18 : 24} />
                      <span className="bloom-card-dots"><DotsIcon /></span>
                    </div>
                    <div>
                      <h4 className="bloom-card-title">{level}</h4>
                      <div className="bloom-card-sub">{d.verbs.slice(0, 2).join(" · ")}</div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}