import { motion } from "motion/react";

const Github = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.5v-1.75c-2.78.62-3.37-1.36-3.37-1.36-.46-1.2-1.11-1.52-1.11-1.52-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.34 1.12 2.91.86.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05a9.3 9.3 0 015 0c1.9-1.32 2.74-1.05 2.74-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.94-2.35 4.8-4.58 5.06.36.32.68.94.68 1.9v2.82c0 .28.18.61.69.5A10.26 10.26 0 0022 12.25C22 6.58 17.52 2 12 2z" /></svg>);
const LinkedIn = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 11.02 5 2.5 2.5 0 11-.02-5zM3 9h4v12H3V9zm7 0h3.8v1.7h.05c.53-1 1.83-2.1 3.77-2.1 4.03 0 4.78 2.66 4.78 6.1V21h-4v-5.5c0-1.3-.02-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9V21h-4V9z" /></svg>);
const Email = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M4 6h16v12H4V6z" stroke="currentColor" strokeWidth="1.7" /><path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.7" /></svg>);

const team = [
  {
    name: "Aneeza Ahmad", role: "AI/ML Engineer", bio: "Add a short one-line bio here",
        photo: "https://res.cloudinary.com/r2fk1fws/image/upload/v1785581019/nexbyte/images/atjygkb4f958jvrnuqtr.png",

    socials: [["GitHub", <Github />], ["LinkedIn", <LinkedIn />], ["Email", <Email />]],
  },
  {
    name: "Syed Muhammad Mobasil", role: "Flutter App Developer", bio: "Add a short one-line bio here",
        photo: "https://res.cloudinary.com/r2fk1fws/image/upload/v1785584669/nexbyte/images/kffv4cofjh9d2ipmwinj.png",

    socials: [["GitHub", <Github />], ["LinkedIn", <LinkedIn />], ["Email", <Email />]],
  },
  {
    name: "Amama Aziz", role: "Web Developer", bio: "Add a short one-line bio here",
    photo: "https://res.cloudinary.com/r2fk1fws/image/upload/v1785575840/nexbyte/images/j6z5gtwfcxqyo1ol3jib.jpg",
    socials: [["GitHub", <Github />], ["LinkedIn", <LinkedIn />], ["Email", <Email />]],
  },
];

const RING_COLORS = ["#f97316", "#7c3aed", "#2563eb", "#16a34a", "#ec4899"];

export default function Team() {
  const mid = (team.length - 1) / 2;

  return (
    <section className="section" id="team">
      <div className="wrap">
        <div className="section-head animated-list-item">
          <h2>Meet Our Team</h2>
          <p>Experts in AI, education, and technology working to transform academic assessments</p>
        </div>

        <div className="team-fan-list">
          {team.map((m, i) => {
            const dist = Math.abs(i - mid);
            const isCenter = dist < 0.5;
            const ring = RING_COLORS[i % RING_COLORS.length];
            return (
              <div className="team-fan-col" key={m.name} style={{ zIndex: Math.round(team.length - dist) }}>
                <motion.div
                  className={`team-fan-avatar${isCenter ? " center" : ""}`}
                  style={{ borderColor: ring, background: ring }}
                  initial={{ opacity: 0, scale: 0.3, x: (mid - i) * 150 }}
                  whileInView={{ opacity: 1, scale: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.4 }}
                  transition={{ duration: 3.2, delay: dist * 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <img src={m.photo} alt={m.name} />
                </motion.div>

                <motion.div
                  className="team-fan-info"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.4 }}
                  transition={{ duration: 1.6, delay: 1.7 + dist * 0.5 }}
                >
                  <h4 style={isCenter ? { color: "var(--blue)" } : undefined}>{m.name}</h4>
                  <div className="role">{m.role}</div>
                  <div className="bio">{m.bio}</div>
                  <div className="team-socials">
                    {m.socials.map(([label, icon], si) => (
                      <a href="#" aria-label={label} key={si}>{icon}</a>
                    ))}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}