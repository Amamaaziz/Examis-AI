import { useEffect, useRef } from "react";

const steps = [
  {
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>),
    title: "Upload Syllabus",
    body: "Upload your course syllabus in PDF or DOCX format",
  },
  {
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.44 2.5 2.5 0 0 1 0-3.12 3 3 0 0 1 0-4.88 2.5 2.5 0 0 1 0-3.12A2.5 2.5 0 0 1 9.5 2Z" /><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.44 2.5 2.5 0 0 0 0-3.12 3 3 0 0 0 0-4.88 2.5 2.5 0 0 0 0-3.12A2.5 2.5 0 0 0 14.5 2Z" /></svg>),
    title: "Extract CLOs",
    body: "AI automatically extracts Course Learning Outcomes",
  },
  {
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>),
    title: "Select Department",
    body: "Choose your academic department for context",
  },
  {
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v4M12 17v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M2 12h4M17 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" /></svg>),
    title: "Generate Questions",
    body: "AI creates aligned questions instantly",
  },
  {
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><polyline points="9 15 11 17 15 13" /></svg>),
    title: "Preview & Edit",
    body: "Review and customize generated questions",
  },
  {
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>),
    title: "Export Paper",
    body: "Download professionally formatted examination paper",
  },
];

export default function HowItWorks() {
  const rowRef = useRef(null);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const stepEls = Array.from(row.querySelectorAll(".step"));
    const timeouts = [];

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            stepEls.forEach((step, i) => {
              timeouts.push(setTimeout(() => step.classList.add("stack-in"), i * 150));
            });
          } else {
            stepEls.forEach((step) => step.classList.remove("stack-in"));
          }
        });
      },
      { threshold: 0.2 }
    );
    obs.observe(row);

    return () => {
      obs.disconnect();
      timeouts.forEach(clearTimeout);
    };
  }, []);

  return (
    <section className="section section-dark" id="how">
      <div className="wrap">
        <div className="section-head animated-list-item">
          <span className="eyebrow">Simple Workflow</span>
          <h2>6 Steps to <span style={{ background: "linear-gradient(90deg, #3b82f6, #a855f7)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>Perfect Papers</span></h2>
          <p>Our streamlined process gets you from syllabus to examination paper in minutes</p>
        </div>

        <div className="steps-row" ref={rowRef}>
          {steps.map((s) => (
            <div className="step" key={s.title}>
              <div className="step-ic">{s.icon}</div>
              <h4>{s.title}</h4>
              <p>{s.body}</p>
            </div>
          ))}
        </div>

        <div className="how-cta animated-list-item">
          <a href="#download-resources" className="btn btn-outline">Get Started Now</a>
        </div>
      </div>
    </section>
  );
}