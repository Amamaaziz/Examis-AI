const links = [
  { href: "#features", label: "Features" },
  { href: "#how", label: "How It Works" },
  { href: "#demo", label: "Demo" },
  { href: "#team", label: "Team" },
  { href: "#download-resources", label: "Download" },
];

export default function Nav({ theme, setTheme, drawerOpen, setDrawerOpen }) {
  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <nav className="nav">
        <div className="nav-inner">
          <a href="#" className="brand">
            <img src="/logo.jpeg" alt="Examis AI Logo" className="brand-logo-img" />
            Examis AI
          </a>

          <div className="nav-links">
            {links.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </div>

          <div className="nav-actions-container">
            <button className="theme-toggle" onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))} aria-label="Toggle color theme">
              <svg className="moon-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
              <svg className="sun-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.22" x2="5.64" y2="17.78" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>
            </button>

            <div className="nav-right">
              <a href="#download-resources" className="btn btn-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "2px" }}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                Download App
              </a>
            </div>

            <button className={`menu-toggle${drawerOpen ? " open" : ""}`} onClick={() => setDrawerOpen((o) => !o)} aria-label="Toggle navigation menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </nav>

      <div className={`drawer-overlay${drawerOpen ? " open" : ""}`} onClick={closeDrawer}></div>
      <div className={`mobile-drawer${drawerOpen ? " open" : ""}`}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={closeDrawer}>{l.label}</a>
        ))}
        <a href="#download-resources" className="btn btn-primary" style={{ marginTop: "16px" }} onClick={closeDrawer}>Download App</a>
      </div>
    </>
  );
}