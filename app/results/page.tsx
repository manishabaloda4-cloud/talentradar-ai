"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const gradeColors: Record<string, string> = {
  S: "#00D4AA", A: "#6C63FF", B: "#FFB800", C: "#FF8C42", D: "#FF4567"
};

export default function ResultsPage() {
  const [profile, setProfile] = useState<any>(null);
  const [roadmap, setRoadmap] = useState<any>(null);
  const [loadingRoadmap, setLoadingRoadmap] = useState(false);
  const [activeTab, setActiveTab] = useState<"score" | "roadmap">("score");

  useEffect(() => {
    const data = localStorage.getItem("talentradar_profile");
    if (data) setProfile(JSON.parse(data));
  }, []);

  const getScoreColor = (score: number) => {
    if (score >= 85) return "#00D4AA";
    if (score >= 70) return "#6C63FF";
    if (score >= 55) return "#FFB800";
    return "#FF4567";
  };

  const fetchRoadmap = async () => {
    if (!profile || roadmap) { setActiveTab("roadmap"); return; }
    setLoadingRoadmap(true);
    setActiveTab("roadmap");
    try {
      const res = await fetch("/api/roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });
      const data = await res.json();
      setRoadmap(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingRoadmap(false);
    }
  };

  if (!profile) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg)" }}>
        <div style={{ textAlign: "center" }}>
          <p style={{ color: "var(--muted)", marginBottom: 20 }}>No profile found.</p>
          <Link href="/student"><button className="btn-primary">Build Your Profile</button></Link>
        </div>
      </div>
    );
  }

  const scoreColor = getScoreColor(profile.score);
  const gradeColor = gradeColors[profile.grade] || "#6C63FF";

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <nav style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "20px 48px", borderBottom: "1px solid var(--border)"
      }}>
        <Link href="/" style={{ textDecoration: "none" }}>
          <span style={{ fontWeight: 800, fontSize: 20 }}>TalentRadar<span className="gradient-text"> AI</span></span>
        </Link>
        <Link href="/student">
          <button className="btn-secondary" style={{ padding: "8px 20px", fontSize: 14 }}>Retake Assessment</button>
        </Link>
      </nav>

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "48px 24px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8 }}>
            Your AI Profile, <span className="gradient-text">{profile.name?.split(" ")[0]}</span>
          </h1>
          <p style={{ color: "var(--muted)" }}>{profile.college} · {profile.year} · {profile.branch}</p>
        </div>

        {/* Score Card */}
        <div className="card" style={{
          textAlign: "center", marginBottom: 24,
          background: `linear-gradient(135deg, var(--surface), rgba(108,99,255,0.05))`,
          border: `1px solid ${scoreColor}33`
        }}>
          <div style={{
            width: 160, height: 160, borderRadius: "50%", margin: "0 auto 24px",
            border: `6px solid ${scoreColor}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            flexDirection: "column", background: `${scoreColor}15`,
            boxShadow: `0 0 40px ${scoreColor}40`
          }}>
            <div style={{ fontSize: 52, fontWeight: 800, color: scoreColor }}>{profile.score}</div>
            <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>OUT OF 100</div>
          </div>

          <div style={{
            display: "inline-block", padding: "6px 20px", borderRadius: 100,
            background: `${gradeColor}20`, border: `1px solid ${gradeColor}50`,
            color: gradeColor, fontWeight: 700, fontSize: 14, marginBottom: 8
          }}>
            Grade {profile.grade} — {profile.gradeLabel}
          </div>

          <p style={{ color: "var(--muted)", fontSize: 14, maxWidth: 500, margin: "12px auto 0" }}>
            {profile.recruiterNote}
          </p>
        </div>

        {/* Score Breakdown */}
        <div className="card" style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>📊 Score Breakdown</h2>
          {[
            { label: "Academic Performance", key: "academicScore", max: 25 },
            { label: "Technical Skills", key: "skillsScore", max: 25 },
            { label: "Projects & Portfolio", key: "projectsScore", max: 25 },
            { label: "Experience & Exposure", key: "experienceScore", max: 25 },
          ].map(({ label, key, max }) => {
            const val = profile.breakdown?.[key] || 0;
            const pct = (val / max) * 100;
            return (
              <div key={key} style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 500 }}>{label}</span>
                  <span style={{ fontSize: 14, color: "var(--accent)", fontWeight: 700 }}>{val}/{max}</span>
                </div>
                <div style={{ height: 8, background: "var(--surface2)", borderRadius: 4, overflow: "hidden" }}>
                  <div style={{
                    height: "100%", width: `${pct}%`,
                    background: `linear-gradient(90deg, var(--accent), var(--accent2))`,
                    borderRadius: 4, transition: "width 1s ease"
                  }} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Top Roles */}
        <div className="card" style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>🎯 Best-Fit Roles</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {profile.topRoles?.map((role: string) => (
              <span key={role} style={{
                padding: "8px 18px", borderRadius: 100, fontSize: 13, fontWeight: 600,
                background: "rgba(108,99,255,0.15)", border: "1px solid rgba(108,99,255,0.3)",
                color: "var(--accent)"
              }}>{role}</span>
            ))}
          </div>
        </div>

        {/* Strengths & Improvements */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
          <div className="card">
            <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, color: "#00D4AA" }}>✅ Strengths</h2>
            {profile.strengths?.map((s: string, i: number) => (
              <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
                <span style={{ color: "#00D4AA", marginTop: 2 }}>●</span>
                <span style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.5 }}>{s}</span>
              </div>
            ))}
          </div>
          <div className="card">
            <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, color: "#FFB800" }}>🎯 To Improve</h2>
            {profile.improvements?.map((s: string, i: number) => (
              <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
                <span style={{ color: "#FFB800", marginTop: 2 }}>●</span>
                <span style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.5 }}>{s}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs: Roadmap */}
        <div className="card">
          <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
            <button onClick={() => setActiveTab("score")}
              style={{
                padding: "8px 20px", borderRadius: 8, fontWeight: 600, fontSize: 14,
                cursor: "pointer", border: "none",
                background: activeTab === "score" ? "var(--accent)" : "var(--surface2)",
                color: "white"
              }}>Score Details</button>
            <button onClick={fetchRoadmap}
              style={{
                padding: "8px 20px", borderRadius: 8, fontWeight: 600, fontSize: 14,
                cursor: "pointer", border: "none",
                background: activeTab === "roadmap" ? "var(--accent)" : "var(--surface2)",
                color: "white"
              }}>
              {loadingRoadmap ? "⚡ Generating..." : "📍 30-Day Roadmap"}
            </button>
          </div>

          {activeTab === "roadmap" && (
            <div>
              {loadingRoadmap ? (
                <div style={{ textAlign: "center", padding: "40px", color: "var(--muted)" }}>
                  <div style={{ fontSize: 32, marginBottom: 16 }}>⚡</div>
                  <p>AI is generating your personalized roadmap...</p>
                </div>
              ) : roadmap ? (
                <div>
                  <div style={{
                    background: "rgba(108,99,255,0.1)", border: "1px solid rgba(108,99,255,0.2)",
                    borderRadius: 10, padding: 16, marginBottom: 24
                  }}>
                    <p style={{ fontSize: 14, color: "var(--accent)", fontWeight: 600 }}>
                      🎯 Key Focus: {roadmap.keyFocus}
                    </p>
                    <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 6 }}>
                      Projected score after 30 days: <strong style={{ color: "#00D4AA" }}>{roadmap.projectedScore}/100</strong>
                    </p>
                  </div>
                  {roadmap.roadmap?.map((week: any) => (
                    <div key={week.week} style={{ marginBottom: 20, paddingLeft: 20, borderLeft: "2px solid var(--border)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                        <div style={{
                          width: 28, height: 28, borderRadius: "50%",
                          background: "var(--accent)", display: "flex", alignItems: "center",
                          justifyContent: "center", fontSize: 12, fontWeight: 700,
                          marginLeft: -30
                        }}>W{week.week}</div>
                        <h3 style={{ fontSize: 15, fontWeight: 700 }}>{week.title}</h3>
                      </div>
                      <p style={{ fontSize: 13, color: "var(--accent2)", marginBottom: 8 }}>Goal: {week.goal}</p>
                      {week.tasks?.map((task: string, i: number) => (
                        <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6, alignItems: "flex-start" }}>
                          <span style={{ color: "var(--muted)", fontSize: 13 }}>→</span>
                          <span style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.5 }}>{task}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: "var(--muted)", textAlign: "center", padding: 20 }}>Click "30-Day Roadmap" to generate your personalized plan.</p>
              )}
            </div>
          )}

          {activeTab === "score" && (
            <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.7 }}>
              Your profile is now visible to recruiters on TalentRadar AI. Companies searching for <strong style={{ color: "var(--text)" }}>{profile.topRoles?.[0]}</strong> and similar roles may reach out. Keep improving your score to move up the discovery rankings.
            </p>
          )}
        </div>

        <div style={{ textAlign: "center", marginTop: 32 }}>
          <Link href="/recruiter">
            <button className="btn-secondary">See Recruiter View →</button>
          </Link>
        </div>
      </div>
    </div>
  );
}
