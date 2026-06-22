"use client";
import { useState } from "react";
import Link from "next/link";

const skillOptions = ["JavaScript","TypeScript","Python","React","Next.js","Node.js","C++","Java","Machine Learning","Data Science","UI/UX Design","SQL","MongoDB","AWS","Docker","Flutter"];
const yearOptions = ["Any", "1st Year", "2nd Year", "3rd Year", "4th Year"];

const gradeColors: Record<string, string> = {
  S: "#00D4AA", A: "#6C63FF", B: "#FFB800", C: "#FF8C42", D: "#FF4567"
};

function getGrade(score: number) {
  if (score >= 90) return "S";
  if (score >= 80) return "A";
  if (score >= 65) return "B";
  if (score >= 50) return "C";
  return "D";
}

export default function RecruiterPage() {
  const [filters, setFilters] = useState({
    role: "", minScore: "60", minCgpa: "7.0", year: "Any"
  });
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const handleSearch = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...filters, skills: selectedSkills }),
      });
      const data = await res.json();
      setResults(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <nav style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "20px 48px", borderBottom: "1px solid var(--border)"
      }}>
        <Link href="/" style={{ textDecoration: "none" }}>
          <span style={{ fontWeight: 800, fontSize: 20 }}>TalentRadar<span className="gradient-text"> AI</span></span>
        </Link>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div style={{
            padding: "6px 14px", borderRadius: 100, fontSize: 12, fontWeight: 600,
            background: "rgba(0,212,170,0.15)", color: "#00D4AA",
            border: "1px solid rgba(0,212,170,0.3)"
          }}>🏢 Recruiter View</div>
          <Link href="/student">
            <button className="btn-secondary" style={{ padding: "8px 16px", fontSize: 13 }}>Student Side</button>
          </Link>
        </div>
      </nav>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px" }}>
        <div style={{ marginBottom: 40 }}>
          <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 10 }}>
            Find <span className="gradient-text">Top Talent</span> Before They Apply
          </h1>
          <p style={{ color: "var(--muted)", fontSize: 16 }}>
            AI-powered candidate discovery. Search by skills, score, and fit — not just keywords.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 24 }}>
          {/* Filters */}
          <div>
            <div className="card" style={{ position: "sticky", top: 24 }}>
              <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>🔍 Search Filters</h2>

              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div>
                  <label>Hiring For</label>
                  <input placeholder="e.g. Frontend Developer, ML Engineer"
                    value={filters.role} onChange={e => setFilters({ ...filters, role: e.target.value })} />
                </div>

                <div>
                  <label>Min AI Score</label>
                  <input type="range" min="0" max="100" value={filters.minScore}
                    onChange={e => setFilters({ ...filters, minScore: e.target.value })}
                    style={{ width: "100%", accentColor: "var(--accent)", background: "transparent", border: "none", padding: 0 }} />
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--muted)", marginTop: 4 }}>
                    <span>0</span>
                    <span style={{ color: "var(--accent)", fontWeight: 700 }}>{filters.minScore}+</span>
                    <span>100</span>
                  </div>
                </div>

                <div>
                  <label>Min CGPA</label>
                  <select value={filters.minCgpa} onChange={e => setFilters({ ...filters, minCgpa: e.target.value })}>
                    <option value="6.0">6.0+</option>
                    <option value="7.0">7.0+</option>
                    <option value="7.5">7.5+</option>
                    <option value="8.0">8.0+</option>
                    <option value="8.5">8.5+</option>
                    <option value="9.0">9.0+</option>
                  </select>
                </div>

                <div>
                  <label>Year of Study</label>
                  <select value={filters.year} onChange={e => setFilters({ ...filters, year: e.target.value })}>
                    {yearOptions.map(y => <option key={y}>{y}</option>)}
                  </select>
                </div>

                <div>
                  <label>Required Skills</label>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
                    {skillOptions.map(skill => (
                      <button key={skill} onClick={() => toggleSkill(skill)}
                        style={{
                          padding: "5px 12px", borderRadius: 100, fontSize: 12, fontWeight: 500,
                          cursor: "pointer", transition: "all 0.15s", border: "1px solid",
                          borderColor: selectedSkills.includes(skill) ? "var(--accent)" : "var(--border)",
                          background: selectedSkills.includes(skill) ? "rgba(108,99,255,0.2)" : "transparent",
                          color: selectedSkills.includes(skill) ? "var(--accent)" : "var(--muted)",
                        }}>
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>

                <button className="btn-primary" onClick={handleSearch} disabled={loading}
                  style={{ width: "100%", marginTop: 8 }}>
                  {loading ? "⚡ AI Searching..." : "Search Candidates →"}
                </button>
              </div>
            </div>
          </div>

          {/* Results */}
          <div>
            {!results && !loading && (
              <div style={{
                textAlign: "center", padding: "80px 24px",
                border: "2px dashed var(--border)", borderRadius: 16
              }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>🔭</div>
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Start Your Search</h3>
                <p style={{ color: "var(--muted)" }}>Set your filters and let AI find the best candidates for you.</p>
              </div>
            )}

            {loading && (
              <div style={{ textAlign: "center", padding: "80px 24px" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>⚡</div>
                <p style={{ color: "var(--muted)" }}>AI is ranking candidates for you...</p>
              </div>
            )}

            {results && (
              <div>
                {/* Top Pick Banner */}
                {results.topPick && (
                  <div style={{
                    background: "linear-gradient(135deg, rgba(0,212,170,0.1), rgba(108,99,255,0.1))",
                    border: "1px solid rgba(0,212,170,0.3)", borderRadius: 12,
                    padding: "16px 20px", marginBottom: 20
                  }}>
                    <div style={{ fontSize: 12, color: "#00D4AA", fontWeight: 700, marginBottom: 4 }}>
                      🏆 AI TOP PICK
                    </div>
                    <p style={{ fontSize: 14, color: "var(--text)" }}>{results.topPick}</p>
                  </div>
                )}

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <h2 style={{ fontSize: 18, fontWeight: 700 }}>
                    {results.total} Candidates Found
                  </h2>
                  <span style={{ fontSize: 13, color: "var(--muted)" }}>Ranked by AI fit score</span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {results.candidates?.map((c: any, i: number) => {
                    const grade = getGrade(c.score);
                    const gradeColor = gradeColors[grade];
                    return (
                      <div key={c.id} className="card"
                        style={{ transition: "border-color 0.2s", cursor: "pointer" }}
                        onMouseEnter={e => e.currentTarget.style.borderColor = "var(--accent)"}
                        onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}>
                        <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                          {/* Rank */}
                          <div style={{
                            width: 36, height: 36, borderRadius: "50%",
                            background: i === 0 ? "linear-gradient(135deg, var(--accent), var(--accent2))" : "var(--surface2)",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 14, fontWeight: 700, flexShrink: 0
                          }}>
                            {i === 0 ? "🥇" : `#${i + 1}`}
                          </div>

                          <div style={{ flex: 1 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                              <div>
                                <h3 style={{ fontSize: 16, fontWeight: 700 }}>{c.name}</h3>
                                <p style={{ color: "var(--muted)", fontSize: 13 }}>
                                  {c.college} · {c.year} · CGPA {c.cgpa}
                                </p>
                              </div>
                              <div style={{ textAlign: "right" }}>
                                <div style={{
                                  fontSize: 28, fontWeight: 800, color: gradeColor, lineHeight: 1
                                }}>{c.score}</div>
                                <div style={{
                                  fontSize: 11, color: gradeColor, fontWeight: 700,
                                  background: `${gradeColor}20`, padding: "2px 8px",
                                  borderRadius: 100, marginTop: 4
                                }}>Grade {grade}</div>
                              </div>
                            </div>

                            {/* Skills */}
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: "10px 0" }}>
                              {c.skills?.map((skill: string) => (
                                <span key={skill} style={{
                                  padding: "3px 10px", borderRadius: 100, fontSize: 11, fontWeight: 500,
                                  background: selectedSkills.includes(skill) ? "rgba(108,99,255,0.2)" : "var(--surface2)",
                                  color: selectedSkills.includes(skill) ? "var(--accent)" : "var(--muted)",
                                  border: selectedSkills.includes(skill) ? "1px solid var(--accent)" : "1px solid var(--border)"
                                }}>{skill}</span>
                              ))}
                            </div>

                            {/* Internships */}
                            <p style={{ fontSize: 12, color: "var(--muted)", marginBottom: 8 }}>
                              💼 {c.internships || "No internships yet"}
                            </p>

                            {/* AI Insight */}
                            {c.aiInsight && (
                              <div style={{
                                background: "rgba(108,99,255,0.08)", borderRadius: 8,
                                padding: "8px 12px", fontSize: 13, color: "var(--muted)",
                                borderLeft: "3px solid var(--accent)"
                              }}>
                                🤖 {c.aiInsight}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
