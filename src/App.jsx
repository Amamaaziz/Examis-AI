import { useEffect, useRef, useState } from "react";
import "./styles.css";

import Nav from "./components/Nav";
import Hero from "./components/Hero";
import StatsStrip from "./components/StatsStrip";
import DemoSection from "./components/DemoSection";
import BloomSection from "./components/BloomSection";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Team from "./components/Team";
import Downloads from "./components/Downloads";
import Footer from "./components/Footer";

export default function App() {
  const rootRef = useRef(null);
  // To persist theme across reloads, initialise from localStorage here and
  // write to it inside the effect below (removed to keep the demo sandbox-safe).
  const [theme, setTheme] = useState("light");
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  // Shared scroll-reveal for every .animated-list-item in the tree.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("in-view");
          else {
            entry.target.style.transitionDelay = "0s";
            entry.target.classList.remove("in-view");
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );

    const observeAll = (container) => {
      if (container.classList?.contains("animated-list-item")) io.observe(container);
      container.querySelectorAll?.(".animated-list-item").forEach((el) => io.observe(el));
    };

    // Observe everything present now.
    observeAll(root);

    // Also observe anything added later (e.g. after a hot-reload or dynamic content),
    // so newly mounted sections don't stay stuck at opacity 0.
    const mo = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        m.addedNodes.forEach((node) => {
          if (node.nodeType === 1) observeAll(node);
        });
      });
    });
    mo.observe(root, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <div className="examis" ref={rootRef} data-theme={theme === "dark" ? "dark" : undefined}>
      <Nav theme={theme} setTheme={setTheme} drawerOpen={drawerOpen} setDrawerOpen={setDrawerOpen} />
      <Hero />
      <StatsStrip />
      <DemoSection />
      <BloomSection />
      <Features />
      <HowItWorks />
      <Team />
      <Downloads />
      <Footer />
    </div>
  );
}