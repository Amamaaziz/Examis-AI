import Counter from "./Counter";

export default function StatsStrip() {
  return (
    <div className="stats-strip">
      <div className="stats-inner">
        <div className="stat-box animated-list-item">
          <div className="icon" style={{ background: "#dbeafe", color: "#2563eb" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M6 3h9l5 5v13a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1z" stroke="currentColor" strokeWidth="2" /><path d="M9 13l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <Counter to={10000} suffix="+" /><span>Exams Generated</span>
        </div>
        <div className="stat-box animated-list-item">
          <div className="icon" style={{ background: "#d1fae5", color: "#059669" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" /><path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </div>
          <Counter to={95} suffix="%" /><span>Time Reduction</span>
        </div>
        <div className="stat-box animated-list-item">
          <div className="icon" style={{ background: "#ede9fe", color: "#7c3aed" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3.2" stroke="currentColor" strokeWidth="2" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><circle cx="17" cy="8" r="2.6" stroke="currentColor" strokeWidth="1.6" /><path d="M15.5 14.2c2.6.4 4.5 2.6 4.5 5.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </div>
          <Counter to={500} suffix="+" /><span>Active Faculty</span>
        </div>
        <div className="stat-box animated-list-item">
          <div className="icon" style={{ background: "#fef9c3", color: "#ca8a04" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3 17l5-5 4 4 8-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M15 7h5v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <Counter to={4.9} suffix="/5" decimal /><span>User Rating</span>
        </div>
      </div>
    </div>
  );
}