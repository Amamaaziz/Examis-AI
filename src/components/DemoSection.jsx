import { useEffect, useRef, useState } from "react";
import { questionBank } from "../data";

export default function DemoSection() {
  const [index, setIndex] = useState(0);
  const [flip, setFlip] = useState(""); // "" | "flip-out" | "flip-in"
  const [generating, setGenerating] = useState(false);

  const gridRef = useRef(null);
  const busyRef = useRef(false);      // guards overlapping generations
  const intervalRef = useRef(null);
  const timeoutsRef = useRef([]);

  const q = questionBank[index];

  const generate = () => {
    if (busyRef.current) return;
    busyRef.current = true;
    setGenerating(true);
    setFlip("flip-out");

    const t1 = setTimeout(() => {
      setIndex((i) => (i + 1) % questionBank.length);
      setFlip("flip-in");
      setGenerating(false);
      const t2 = setTimeout(() => {
        setFlip("");
        busyRef.current = false;
      }, 300);
      timeoutsRef.current.push(t2);
    }, 350);
    timeoutsRef.current.push(t1);
  };

  // Auto-cycle while the demo is in view; pause on hover.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const start = () => {
      if (intervalRef.current) return;
      intervalRef.current = setInterval(generate, 4000);
    };
    const stop = () => {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    };

    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => (e.isIntersecting ? start() : stop())),
      { threshold: 0.3 }
    );
    obs.observe(grid);

    const onEnter = () => stop();
    const onLeave = () => {
      const rect = grid.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) start();
    };
    grid.addEventListener("mouseenter", onEnter);
    grid.addEventListener("mouseleave", onLeave);

    return () => {
      stop();
      obs.disconnect();
      grid.removeEventListener("mouseenter", onEnter);
      grid.removeEventListener("mouseleave", onLeave);
      timeoutsRef.current.forEach(clearTimeout);
      timeoutsRef.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="section" id="demo">
      <div className="wrap">
        <div className="section-head animated-list-item">
          <h2>AI Question Generation in Action</h2>
          <p>Watch how our AI generates contextually relevant questions with automatic Bloom's Taxonomy classification</p>
        </div>

        <div className="demo-grid" ref={gridRef}>
          <div className="demo-card animated-list-item">
            <div className="demo-card-head">
              <h3>AI Generator</h3>
              <span className="sparkle">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6L12 3z" fill="currentColor" /></svg>
              </span>
            </div>
            <div>
              <div className="field"><div className="k">Course</div><div className="v">Object-Oriented Programming</div></div>
              <div className="field">
                <div className="k">
                  <span className="term-tip">Target CLO
                    <span className="tip-box">CLO = Course Learning Outcome — a specific skill or knowledge students should gain from a course.</span>
                  </span>
                </div>
                <div className="v">{q.cloFull}</div>
              </div>
              <div className="field"><div className="k">Bloom's Level</div><div className="v">{q.bloom}</div></div>
            </div>
            <button className="generate-btn" onClick={generate} disabled={generating}>
              {generating ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 50 50" style={{ animation: "spin 1s linear infinite", marginRight: "4px" }}>
                    <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" strokeWidth="5" strokeDasharray="31.4, 31.4" />
                  </svg>
                  Generating...
                </>
              ) : (
                <>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6L12 3z" fill="currentColor" /></svg>
                  Generate New Question
                </>
              )}
            </button>
          </div>

          <div className="question-card-wrapper animated-list-item">
            <div className={`question-card ${flip}`.trim()}>
              <div className="q-head">
                <div>
                  <span className="tag tag-mcq">{q.type}</span>
                </div>
                <div className="marks"><span>{q.marks}</span><span>marks</span></div>
              </div>
              <div className="tags-row">
                <span className="tag tag-remember">{q.bloom}</span>
                <span className="term-tip"><span className="tag tag-clo">{q.clo}</span>
                  <span className="tip-box">CLO = Course Learning Outcome — the specific goal this question is testing.</span>
                </span>
                <span className="tag tag-easy">{q.diff}</span>
              </div>
              <div className="q-text">{q.text}</div>

              <div>
                {Array.isArray(q.answer) ? (
                  q.answer.map((opt) => <div className="option" key={opt}>{opt}</div>)
                ) : (
                  <div className="answer-placeholder">{q.answer}</div>
                )}
              </div>

              <div className="q-foot">
                <span className="verified">✓ AI Generated &amp; Verified</span>
                <span className="q-num">Question #<span>{q.qNum}</span></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}