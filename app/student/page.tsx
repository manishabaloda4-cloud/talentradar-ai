"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const skills = ["JavaScript","TypeScript","Python","React","Next.js","Node.js","C++","Java","Machine Learning","Data Science","UI/UX Design","Figma","SQL","MongoDB","AWS","Docker","Git","Flutter","Android","iOS"];

export default function StudentPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [form, setForm] = useState({
    name: "", college: "", year: "", branch: "", cgpa: "",
    projects: "", certifications: "", github: "", internships: "", state: ""
  });

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const handleSubmit = async () => {
    if (!form.name || !form.college || !form.cgpa || selectedSkills.length === 0) {
      alert("Please fill in Name, College, CGPA and select at least one skill.");
      return;
    }
    setLoading(true);
    try {
      const payload = { ...form, skills: selectedSkills };
      const res = await fetch("/api/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      localStorage.setItem("talentradar_profile", JSON.stringify({ ...payload, ...data }));
      router.push("/results");
    } catch (e: any) {
      alert("Error: " + e.message);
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
        <span style={{ color: "var(--muted)", fontSize: 14 }}>Student Profile</span>
      </nav>

      <div style={{ maxWidth: 720, margin: "0 auto", padding: "48px 24px" }}>
        <div style={{ marginBottom: 40 }}>
          <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 10 }}>
            Build Your <span className="gradient-text">AI Profile</span>
          </h1>
          <p style={{ color: "var(--muted)", fontSize: 16 }}>
            Fill in your details. Our AI will score your hire-readiness and create your discovery profile.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Basic Info */}
          <div className="card">
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>📋 Basic Information</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div>
                <label>Full Name *</label>
                <input placeholder="Priya Sharma" value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label>College / University *</label>
                <input placeholder="Lovely Professional University" value={form.college}
                  onChange={e => setForm({ ...form, college: e.target.value })} />
              </div>
              <div>
                <label>Branch / Stream</label>
                <input placeholder="CSE (AI/ML)" value={form.branch}
                  onChange={e => setForm({ ...form, branch: e.target.value })} />
              </div>
              <div>
                <label>Year of Study</label>
                <select value={form.year} onChange={e => setForm({ ...form, year: e.target.value })}>
                  <option value="">Select Year</option>
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>4th Year</option>
                </select>
              </div>
              <div>
                <label>CGPA *</label>
                <input type="number" min="0" max="10" step="0.01" placeholder="9.67"
                  value={form.cgpa} onChange={e => setForm({ ...form, cgpa: e.target.value })} />
              </div>
              <div>
                <label>State</label>
                <input placeholder="Punjab" value={form.state}
                  onChange={e => setForm({ ...form, state: e.target.value })} />
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="card">
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>⚡ Skills *</h2>
            <p style={{ color: "var(--muted)", fontSize: 13, marginBottom: 16 }}>Select all that apply</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {skills.map(skill => (
                <button key={skill} onClick={() => toggleSkill(skill)}
                  style={{
                    padding: "8px 16px", borderRadius: 100, fontSize: 13, fontWeight: 500,
                    cursor: "pointer", transition: "all 0.2s", border: "1px solid",
                    borderColor: selectedSkills.includes(skill) ? "var(--accent)" : "var(--border)",
                    background: selectedSkills.includes(skill) ? "rgba(108,99,255,0.2)" : "var(--surface2)",
                    color: selectedSkills.includes(skill) ? "var(--accent)" : "var(--text)",
                  }}>
                  {skill}
                </button>
              ))}
            </div>
          </div>

          {/* Projects & Experience */}
          <div className="card">
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>🚀 Projects & Experience</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <label>Projects (describe briefly)</label>
                <textarea rows={3} placeholder="e.g. Built an AI scholarship finder using Next.js and Groq API, deployed on Vercel..."
                  value={form.projects} onChange={e => setForm({ ...form, projects: e.target.value })}
                  style={{ resize: "vertical" }} />
              </div>
              <div>
                <label>Certifications</label>
                <input placeholder="e.g. Generative AI with JavaScript (Microsoft), Python (Kaggle)"
                  value={form.certifications} onChange={e => setForm({ ...form, certifications: e.target.value })} />
              </div>
              <div>
                <label>GitHub Profile URL</label>
                <input placeholder="https://github.com/yourusername"
                  value={form.github} onChange={e => setForm({ ...form, github: e.target.value })} />
              </div>
              <div>
                <label>Internships / Work Experience</label>
                <input placeholder="e.g. None yet / Web Dev Intern at XYZ (2 months)"
                  value={form.internships} onChange={e => setForm({ ...form, internships: e.target.value })} />
              </div>
            </div>
          </div>

          <button className="btn-primary" onClick={handleSubmit} disabled={loading}
            style={{ fontSize: 16, padding: "16px", width: "100%" }}>
            {loading ? "⚡ AI is scoring your profile..." : "Get My Hire-Readiness Score →"}
          </button>
        </div>
      </div>
    </div>
  );
}
