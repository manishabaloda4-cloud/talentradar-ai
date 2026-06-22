"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const stats = [
  { value: "2.3Cr+", label: "Students Undiscovered" },
  { value: "73%", label: "Hirers Miss Top Talent" },
  { value: "AI", label: "Powered Matching" },
];

const features = [
  {
    icon: "⚡",
    title: "AI Hire-Readiness Score",
    desc: "Groq + Llama 3.3 evaluates your skills, projects, and profile to give you a real score — not just a resume rank.",
  },
  {
    icon: "🗺️",
    title: "Personalized Roadmap",
    desc: "Get a step-by-step AI roadmap to improve your score and become more discoverable to top companies.",
  },
  {
    icon: "🔭",
    title: "Recruiter Discovery",
    desc: "Companies on Redrob can find you before you even apply. Get discovered based on potential, not just experience.",
  },
  {
    icon: "📊",
    title: "Smart Candidate Search",
    desc: "Recruiters filter by skill, CGPA, college, year, and AI score to find exactly who they need — fast.",
  },
];

export default function Home() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      {/* Nav */}
      <nav style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "20px 48px", borderBottom: "1px solid var(--border)",
        position: "sticky", top: 0, background: "rgba(10,10,15,0.95)",
        backdropFilter: "blur(12px)", zIndex: 100
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "linear-gradient(135deg, var(--accent), var(--accent2))",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18
          }}>🎯</div>
          <span style={{ fontWeight: 800, fontSize: 20 }}>TalentRadar<span className="gradient-text"> AI</span></span>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <Link href="/student">
            <button className="btn-secondary" style={{ padding: "10px 20px" }}>I'm a Student</button>
          </Link>
          <Link href="/recruiter">
            <button className="btn-primary" style={{ padding: "10px 20px" }}>I'm a Recruiter</button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ textAlign: "center", padding: "100px 24px 80px", maxWidth: 800, margin: "0 auto" }}>
        <div style={{
          display: "inline-block", background: "rgba(108,99,255,0.15)",
          border: "1px solid rgba(108,99,255,0.3)", borderRadius: 100,
          padding: "6px 18px", fontSize: 13, color: "var(--accent)",
          fontWeight: 600, marginBottom: 28, letterSpacing: "0.05em"
        }}>
          🚀 POWERED BY REDROB × GROQ AI
        </div>

        <h1 style={{ fontSize: "clamp(36px, 6vw, 68px)", fontWeight: 800, lineHeight: 1.1, marginBottom: 24 }}>
          Discover Talent<br />
          <span className="gradient-text">Before The Resume</span>
        </h1>

        <p style={{ fontSize: 18, color: "var(--muted)", lineHeight: 1.7, marginBottom: 48, maxWidth: 560, margin: "0 auto 48px" }}>
          TalentRadar AI scores your hire-readiness, builds your discovery profile, and connects you with recruiters — before you even apply.
        </p>

        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/student">
            <button className="btn-primary glow" style={{ fontSize: 16, padding: "14px 36px" }}>
              Get Your AI Score →
            </button>
          </Link>
          <Link href="/recruiter">
            <button className="btn-secondary" style={{ fontSize: 16, padding: "14px 36px" }}>
              Find Talent Now
            </button>
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section style={{
        display: "flex", justifyContent: "center", gap: 48,
        padding: "48px 24px", flexWrap: "wrap",
        borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)",
        background: "var(--surface)"
      }}>
        {stats.map((s, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div className="gradient-text" style={{ fontSize: 40, fontWeight: 800 }}>{s.value}</div>
            <div style={{ color: "var(--muted)", fontSize: 14, marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </section>

      {/* Features */}
      <section style={{ maxWidth: 1000, margin: "0 auto", padding: "80px 24px" }}>
        <h2 style={{ textAlign: "center", fontSize: 36, fontWeight: 800, marginBottom: 16 }}>
          How TalentRadar Works
        </h2>
        <p style={{ textAlign: "center", color: "var(--muted)", marginBottom: 56, fontSize: 16 }}>
          Two sides. One intelligent platform. Powered by Groq + Llama 3.3.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
          {features.map((f, i) => (
            <div key={i} className="card" style={{ transition: "border-color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--accent)")}
              onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--border)")}>
              <div style={{ fontSize: 32, marginBottom: 16 }}>{f.icon}</div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
              <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        textAlign: "center", padding: "80px 24px",
        background: "var(--surface)", borderTop: "1px solid var(--border)"
      }}>
        <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16 }}>
          Ready to get <span className="gradient-text">discovered?</span>
        </h2>
        <p style={{ color: "var(--muted)", marginBottom: 36, fontSize: 16 }}>
          Build your AI profile in 3 minutes. Get scored. Get hired.
        </p>
        <Link href="/student">
          <button className="btn-primary" style={{ fontSize: 16, padding: "14px 40px" }}>
            Start Now — It's Free
          </button>
        </Link>
      </section>

      {/* Footer */}
      <footer style={{
        textAlign: "center", padding: "24px",
        borderTop: "1px solid var(--border)", color: "var(--muted)", fontSize: 13
      }}>
        TalentRadar AI — Built for INDIA RUNS × Redrob Hackathon 2026 &nbsp;|&nbsp; by Manisha Baloda
      </footer>
    </div>
  );
}
