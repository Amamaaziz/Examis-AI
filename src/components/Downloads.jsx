const DownloadIcon = ({ size = 16, sw = 2.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
);

export default function Downloads() {
  return (
    <section className="section" id="download-resources" style={{ background: "var(--gray-50)", borderTop: "1px solid var(--border-color)" }}>
      <div className="wrap">
        <div className="section-head animated-list-item">
          <h2>Downloads &amp; Resources</h2>
          <p>Get started with Examis AI - download the app, view samples, or explore documentation</p>
        </div>

        <div className="dl-grid">
          <div className="dl-card animated-list-item">
            <div className="dl-icon" style={{ background: "var(--blue)" }}><DownloadIcon size={26} /></div>
            <h3>Desktop Application</h3>
            <p>Full-featured desktop app for Windows, macOS, and Linux</p>
            <div className="dl-meta"><span>125 MB</span><span>•</span><span>v1.0.0</span></div>
            <div className="dl-tags"><span className="dl-tag">Windows</span><span className="dl-tag">macOS</span><span className="dl-tag">Linux</span></div>
            <a href="#" className="btn btn-primary btn-dl"><DownloadIcon />Download Now</a>
          </div>

          <div className="dl-card animated-list-item">
            <div className="dl-icon" style={{ background: "var(--green)" }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>
            </div>
            <h3>Sample Examination Paper</h3>
            <p>Download a sample AI-generated exam to see the quality</p>
            <div className="dl-meta"><span>2.4 MB</span><span>•</span><span>DOCX</span></div>
            <div className="dl-tags"><span className="dl-tag btn-tag">Preview</span><span className="dl-tag btn-tag">Download</span></div>
            <a href="#" className="btn btn-green btn-dl"><DownloadIcon />Download Now</a>
          </div>

        </div>
      </div>
    </section>
  );
}