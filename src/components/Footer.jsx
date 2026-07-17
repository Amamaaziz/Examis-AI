export default function Footer() {
  return (
    <footer className="ft">
      <div className="ft-wrap">
        <div className="ft-grid">
          <div className="ft-brand">
            <a href="#" className="ft-brand-link" aria-label="Examis AI Home">
              <img src="/logo.jpeg" alt="Examis AI Logo" className="ft-brand-logo-img" />
              <span className="ft-brand-name">Examis AI</span>
            </a>
            <p className="ft-tagline">AI-powered examination paper generation for modern educators</p>
            <div className="ft-social">
              <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub Repository"><svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg></a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn Network"><svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg></a>
              <a href="mailto:support@examisai.com" aria-label="Email Support"><svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg></a>
            </div>
          </div>

          <div className="ft-col span-2">
            <h3>Product</h3>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#how">How It Works</a></li>
              <li><a href="#demo">Roadmap</a></li>
            </ul>
          </div>

          <div className="ft-col span-2">
            <h3>Company</h3>
            <ul>
              <li><a href="#team">About Us</a></li>
              <li><a href="#download-resources">Contact</a></li>
            </ul>
          </div>

          <div className="ft-col span-3">
            <h3>Resources</h3>
            <ul>
              <li><a href="#download-resources">Downloads</a></li>
              <li><a href="#download-resources">Documentation</a></li>
              <li><a href="#download-resources">Support</a></li>
            </ul>
          </div>
        </div>

        <div className="ft-bottom">
          <span className="ft-copy">© 2026 Examis AI. All rights reserved.</span>
          <ul>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#" className="active">Cookie Policy</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}