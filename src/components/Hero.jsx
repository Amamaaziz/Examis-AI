import { useEffect, useRef } from "react";
import Counter from "./Counter";
import { heroQuestions } from "../data";

export default function Hero() {
  const cardRef = useRef(null);
  const fill1 = useRef(null);
  const fill2 = useRef(null);
  const fill3 = useRef(null);
  const pct1 = useRef(null);
  const pct2 = useRef(null);
  const pct3 = useRef(null);
  const resultRef = useRef(null);
  const qTextRef = useRef(null);

  useEffect(() => {
    let playing = false;
    let visible = false;
    let cancelled = false;
    let index = 0;

    const fills = [fill1, fill2, fill3];
    const pcts = [pct1, pct2, pct3];
    const targets = [100, 85, 60];

    const typeText = (el, text, speed = 25) => {
      el.textContent = "";
      let i = 0;
      return new Promise((resolve) => {
        const type = () => {
          if (cancelled) return resolve();
          if (i < text.length) {
            el.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
          } else resolve();
        };
        type();
      });
    };

    const wait = (ms) => new Promise((r) => setTimeout(r, ms));

    const play = async () => {
      if (playing || cancelled) return;
      playing = true;

      fills.forEach((f) => f.current && (f.current.style.width = "0%"));
      pcts.forEach((p) => p.current && (p.current.textContent = "0%"));
      if (resultRef.current) resultRef.current.style.opacity = "0";

      await wait(400);
      for (let i = 0; i < fills.length; i++) {
        if (cancelled) { playing = false; return; }
        if (fills[i].current) fills[i].current.style.width = targets[i] + "%";
        if (pcts[i].current) pcts[i].current.textContent = targets[i] + "%";
        await wait(700);
      }
      if (qTextRef.current) await typeText(qTextRef.current, heroQuestions[index]);
      if (resultRef.current) resultRef.current.style.opacity = "1";
      index = (index + 1) % heroQuestions.length;

      setTimeout(() => {
        playing = false;
        if (visible && !cancelled) play();
      }, 3000);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visible = entry.isIntersecting;
          if (entry.isIntersecting) play();
        });
      },
      { threshold: 0.4 }
    );
    if (cardRef.current) obs.observe(cardRef.current);

    return () => {
      cancelled = true;
      obs.disconnect();
    };
  }, []);

  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="animated-list-item">
          <span className="eyebrow">✨ AI-Powered Examination Platform</span>
          <h1>Engineering the Future of <span className="accent">Examination Papers</span></h1>
          <p className="lead">Transform syllabus data into globally standardized, perfectly formatted examination papers using AI. Reduce preparation time from hours to minutes.</p>
          <div className="hero-ctas">
            <a href="#" className="btn btn-outline">▷ Watch Video</a>
          </div>
          <div className="stat-row">
            <div className="stat"><Counter to={500} suffix="+" /><span>Papers Generated</span></div>
            <div className="stat"><Counter to={95} suffix="%" /><span>Time Saved</span></div>
            <div className="stat"><Counter to={50} suffix="+" /><span>Universities</span></div>
          </div>
        </div>

        <div className="hero-card animated-list-item" ref={cardRef}>
          <div className="hero-card-badge">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6L12 3z" fill="currentColor" /></svg>
          </div>
          <div className="dropzone">
            <div className="ic">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M7 17l10-10M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <div className="title">Upload Syllabus</div>
            <div className="sub">PDF, DOCX, or Image</div>
          </div>

          <div className="progress-item">
            <div className="row"><span>Extracting CLOs...</span><span ref={pct1}>0%</span></div>
            <div className="progress-track"><div className="progress-fill" ref={fill1} style={{ width: "0%" }}></div></div>
          </div>
          <div className="progress-item">
            <div className="row"><span>Mapping Bloom's Taxonomy...</span><span ref={pct2}>0%</span></div>
            <div className="progress-track"><div className="progress-fill" ref={fill2} style={{ width: "0%" }}></div></div>
          </div>
          <div className="progress-item">
            <div className="row"><span>Generating Questions...</span><span ref={pct3}>0%</span></div>
            <div className="progress-track"><div className="progress-fill" ref={fill3} style={{ width: "0%" }}></div></div>
          </div>

          <div className="gen-result" ref={resultRef} style={{ opacity: 0 }}>
            <div className="row">
              <span className="label">Question Generated</span>
              <span className="pill-analyze">Analyze</span>
            </div>
            <div className="q" ref={qTextRef}></div>
          </div>
        </div>
      </div>
    </section>
  );
}