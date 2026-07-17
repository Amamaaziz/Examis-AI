import { useEffect, useRef, useState } from "react";

/**
 * Counts up to `to` once it scrolls into view.
 *  - suffix: appended text (e.g. "+", "%", "/5")
 *  - decimal: show one decimal place instead of an integer
 */
export default function Counter({ to, suffix = "", decimal = false }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const duration = 1400;
          const start = performance.now();
          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            setValue(to * eased);
            if (progress < 1) raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
          obs.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [to]);

  const text = (decimal ? value.toFixed(1) : Math.floor(value).toLocaleString()) + suffix;
  return <b ref={ref}>{text}</b>;
}