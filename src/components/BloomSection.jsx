import { useState } from "react";
import { taxonomyData } from "../data";

const nodes = [
  { level: "Center", cls: "node-center", label: (<>Bloom's<br />Taxonomy</>) },
  { level: "Remember", cls: "node-remember", label: "Remember" },
  { level: "Understand", cls: "node-understand", label: "Understand" },
  { level: "Apply", cls: "node-apply", label: "Apply" },
  { level: "Analyze", cls: "node-analyze", label: "Analyze" },
  { level: "Evaluate", cls: "node-evaluate", label: "Evaluate" },
  { level: "Create", cls: "node-create", label: "Create" },
];

export default function BloomSection() {
  const [active, setActive] = useState("Apply");
  const data = taxonomyData[active];

  return (
    <section className="section" id="learning-levels" style={{ background: "var(--bg-body)" }}>
      <div className="wrap">
        <div className="section-head animated-list-item">
          <h2>
            Interactive{" "}
            <span className="term-tip" style={{ background: "linear-gradient(90deg, #3b82f6, #a855f7)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", borderBottom: "1px dashed #a855f7" }}>
              Learning Levels
              <span className="tip-box" style={{ WebkitTextFillColor: "#f8fafc" }}>Bloom's Taxonomy — a framework classifying learning goals from basic recall to advanced creation.</span>
            </span>
          </h2>
          <p>Click on each level to explore sample questions and understand how our AI aligns with educational standards</p>
        </div>

        <div className="bloom-layout">
          <div className="bloom-orbit-container animated-list-item">
            {nodes.map((n) => (
              <div
                key={n.level}
                className={`bloom-node ${n.cls}${active === n.level ? " active" : ""}`}
                onClick={() => setActive(n.level)}
              >
                {n.label}
              </div>
            ))}
          </div>

          <div className="bloom-detail-card animated-list-item">
            <div className="bloom-detail-header">
              <div className="bloom-color-indicator" style={{ background: data.color }}></div>
              <h3>{data.title}</h3>
            </div>
            <div className="bloom-subtitle">{data.subtitle}</div>
            <div className="bloom-verbs-section">
              <h4>Example Action Verbs:</h4>
              <div className="bloom-verbs-list">
                {data.verbs.map((v) => (
                  <span className="bloom-verb-tag" key={v}>{v}</span>
                ))}
              </div>
            </div>
            <div className="bloom-sample-box">
              <div className="bloom-sample-label">Sample Question:</div>
              <div className="bloom-sample-text">{data.sample}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}