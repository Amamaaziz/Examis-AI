const features = [
  {
    grad: "linear-gradient(135deg,#3b82f6,#2563eb)",
    icon: (<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6L12 3z" fill="currentColor" /></svg>),
    title: "AI Syllabus Parsing",
    body: "Automatically extract course information, CLOs, PLOs, and topics from any syllabus format",
  },
  {
    grad: "linear-gradient(135deg,#a855f7,#7c3aed)",
    icon: (<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="0.8" fill="currentColor" /></svg>),
    title: "Bloom's Taxonomy Mapping",
    body: "Questions are automatically classified across all six levels of cognitive complexity",
  },
  {
    grad: "linear-gradient(135deg,#22c55e,#16a34a)",
    icon: (<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" fill="currentColor" /></svg>),
    title: "AI Question Generation",
    body: "Generate contextually relevant MCQs, short questions, and long questions in seconds",
  },
  {
    grad: "linear-gradient(135deg,#fbbf24,#f59e0b)",
    icon: (<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="6" rx="7" ry="3" stroke="currentColor" strokeWidth="1.8" /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" stroke="currentColor" strokeWidth="1.8" /></svg>),
    title: "Multi-Department Support",
    body: "Isolated question repositories for different departments with shared university pool",
  },
  {
    grad: "linear-gradient(135deg,#f472b6,#ec4899)",
    icon: (<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.8" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /><circle cx="17" cy="8" r="2.4" stroke="currentColor" strokeWidth="1.5" /><path d="M15.5 14.3c2.6.4 4.5 2.6 4.5 5.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>),
    title: "Collaborative Editing",
    body: "Edit, regenerate, and customize questions with an intuitive editor interface",
  },
  {
    grad: "linear-gradient(135deg,#818cf8,#6366f1)",
    icon: (<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3l7 3v6c0 5-3 8-7 9-4-1-7-4-7-9V6l7-3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>),
    title: "Professional Export",
    body: "Export print-ready DOCX files with university branding and formatting",
  },
];

export default function Features() {
  const handleMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <section className="section" id="features">
      <div className="wrap">
        <div className="section-head animated-list-item">
          <h2>Powerful Features</h2>
          <p>Everything you need to create standardized, high-quality examination papers</p>
        </div>
        <div className="features-grid">
          {features.map((f) => (
            <div className="feature-card animated-list-item" key={f.title} onMouseMove={handleMove}>
              <div className="feature-ic" style={{ background: f.grad }}>{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}