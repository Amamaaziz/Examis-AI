const LinkIcon = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M9 17H7a5 5 0 1 1 0-10h2M15 7h2a5 5 0 1 1 0 10h-2M8 12h8" /></svg>
);
const KeyIcon = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="7.5" cy="15.5" r="5.5" /><path d="M11.5 11.5L21 2" /><path d="M15.5 7.5l3 3L22 7l-3-3" /></svg>
);
const ArrowIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h13M14 6l6 6-6 6" /></svg>
);
const LockIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="11" width="14" height="9" rx="2.5" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
);

const miniFeatures = [
  {
    color: "#7c3aed",
    icon: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="0.8" fill="currentColor" /></svg>),
    title: "Bloom's Taxonomy Mapping",
    body: "Auto-classified across all six cognitive levels",
  },
  {
    color: "#16a34a",
    icon: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" fill="currentColor" /></svg>),
    title: "AI Question Generation",
    body: "MCQs, short & long questions in seconds",
  },
  {
    color: "#f59e0b",
    icon: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="6" rx="7" ry="3" stroke="currentColor" strokeWidth="1.8" /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" stroke="currentColor" strokeWidth="1.8" /></svg>),
    title: "Multi-Department Support",
    body: "Isolated repositories, shared university pool",
  },
  {
    color: "#6366f1",
    icon: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><polyline points="14 2 14 8 20 8" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M9.5 15.5L14 11l1.5 1.5-4.5 4.5H9.5v-1.5z" fill="currentColor" /></svg>),
    title: "Collaborative Editing & Export",
    body: "Edit, regenerate, export branded DOCX files",
  },
];

export default function Features() {
  return (
    <section className="section" id="features">
      <div className="wrap">
        <div className="section-head animated-list-item">
          <h2>Powerful Features</h2>
          <p>Everything you need to create standardized, high-quality examination papers</p>
        </div>

        <div className="feature-story">
          {/* Row 1 — CLO Mapping */}
          <div className="story-row animated-list-item">
            <div className="story-visual story-visual-blue">
              <div className="spotlight-window">
                <div className="spotlight-window-bar">
                  <span className="dot dot-red"></span><span className="dot dot-yellow"></span><span className="dot dot-green"></span>
                  <span className="spotlight-window-title">Traceability View</span>
                </div>
                <div className="spotlight-window-body">
                  <div className="clo-chain">
                    <span className="chain-chip">Question #3</span>
                    <span className="chain-arrow"><ArrowIcon /></span>
                    <span className="chain-chip active">CLO-2</span>
                    <span className="chain-arrow"><ArrowIcon /></span>
                    <span className="chain-chip">PLO-1</span>
                  </div>
                  <div className="clo-meta">
                    <div className="clo-meta-item"><strong>100%</strong><span>Questions mapped</span></div>
                    <div className="clo-meta-item"><strong>12</strong><span>CLOs tracked</span></div>
                    <div className="clo-meta-item"><strong>0</strong><span>Manual entries</span></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="story-text">
              <div className="story-tag"><span className="story-index">01</span><span className="spotlight-eyebrow">Curriculum Alignment</span></div>
              <h3><LinkIcon /> CLO Mapping & Traceability</h3>
              <p>Every question your instructors write or generate is automatically traced back to a Course Learning Outcome — and up from there to your Program Learning Outcomes. No spreadsheets, no manual tagging, no accreditation scramble at review time.</p>
            </div>
          </div>

          {/* Row 2 — BYOK (reversed) */}
          <div className="story-row reverse animated-list-item">
            <div className="story-visual story-visual-light">
              <div className="spotlight-window">
                <div className="spotlight-window-bar">
                  <span className="dot dot-red"></span><span className="dot dot-yellow"></span><span className="dot dot-green"></span>
                  <span className="spotlight-window-title">API Settings</span>
                </div>
                <div className="spotlight-window-body">
                  <div className="byok-mock-row">
                    <span className="byok-mock-lock"><LockIcon /></span>
                    <span className="byok-mock-input">AIzaSy••••••••••••••••<span className="byok-mock-cursor"></span></span>
                  </div>
                  <div className="byok-mock-footer">
                    <span className="byok-mock-badge"><span className="pulse-dot"></span>Unlocked</span>
                    <span className="byok-mock-note">Stored locally · never sent to our servers</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="story-text">
              <div className="story-tag"><span className="story-index">02</span><span className="spotlight-eyebrow">Privacy By Design</span></div>
              <h3><KeyIcon /> BYOK — Bring Your Own Key</h3>
              <p>Examis AI never ships with a shared API budget. Every user connects their own Gemini key — paste it once and every feature unlocks instantly. Your key lives only on your device and is never transmitted to or stored on our servers.</p>
            </div>
          </div>
        </div>

        <div className="feature-marquee animated-list-item">
          <div className="marquee-track">
            {[...miniFeatures, ...miniFeatures].map((f, i) => (
              <div className="marquee-chip" key={i}>
                <span className="marquee-icon" style={{ background: `${f.color}17`, color: f.color, borderColor: `${f.color}33` }}>{f.icon}</span>
                <div>
                  <strong>{f.title}</strong>
                  <span>{f.body}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}