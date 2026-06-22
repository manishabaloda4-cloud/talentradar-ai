import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const mockCandidates = [
  { id: 1, name: "Priya Sharma", college: "IIT Delhi", year: "3rd Year", branch: "CSE", cgpa: 9.2, skills: ["Python", "Machine Learning", "React", "SQL"], score: 88, state: "Delhi", internships: "ML Intern at Swiggy" },
  { id: 2, name: "Arjun Verma", college: "NIT Trichy", year: "4th Year", branch: "CSE", cgpa: 8.7, skills: ["JavaScript", "Node.js", "React", "MongoDB"], score: 82, state: "Tamil Nadu", internships: "Full Stack Intern at Razorpay" },
  { id: 3, name: "Sneha Patel", college: "BITS Pilani", year: "3rd Year", branch: "CS", cgpa: 9.5, skills: ["Python", "Data Science", "Machine Learning", "AWS"], score: 91, state: "Rajasthan", internships: "Data Science Intern at Flipkart" },
  { id: 4, name: "Rohit Kumar", college: "VIT Vellore", year: "2nd Year", branch: "CSE (AI/ML)", cgpa: 8.9, skills: ["Python", "React", "Next.js", "TypeScript"], score: 79, state: "Tamil Nadu", internships: "None" },
  { id: 5, name: "Manisha Baloda", college: "Lovely Professional University", year: "1st Year", branch: "CSE (AI/ML)", cgpa: 9.67, skills: ["JavaScript", "TypeScript", "React", "Next.js", "Python", "Machine Learning"], score: 85, state: "Punjab", internships: "None" },
  { id: 6, name: "Kavya Reddy", college: "IIIT Hyderabad", year: "4th Year", branch: "CSE", cgpa: 9.1, skills: ["Java", "Android", "Flutter", "SQL"], score: 84, state: "Telangana", internships: "Android Intern at Google" },
  { id: 7, name: "Aditya Singh", college: "DTU Delhi", year: "3rd Year", branch: "IT", cgpa: 8.4, skills: ["C++", "Python", "Docker", "AWS", "Git"], score: 76, state: "Delhi", internships: "DevOps Intern at Infosys" },
  { id: 8, name: "Riya Joshi", college: "Manipal Institute", year: "2nd Year", branch: "CSE", cgpa: 8.8, skills: ["UI/UX Design", "Figma", "JavaScript", "React"], score: 78, state: "Karnataka", internships: "Design Intern at Razorpay" },
];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { role, skills, minScore, minCgpa, year } = body;

    let filtered = mockCandidates.filter(c => {
      if (minScore && c.score < Number(minScore)) return false;
      if (minCgpa && c.cgpa < Number(minCgpa)) return false;
      if (year && year !== "Any" && c.year !== year) return false;
      if (skills && Array.isArray(skills) && skills.length > 0) {
        const hasSkill = skills.some((s: string) =>
          c.skills.some((cs: string) => cs.toLowerCase().includes(s.toLowerCase()))
        );
        if (!hasSkill) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      return NextResponse.json({ candidates: [], topPick: null, total: 0 });
    }

    const prompt = `You are a recruiter AI for Redrob. A recruiter is hiring for: "${role || "Software Engineer"}".

Here are the filtered candidates:
${JSON.stringify(filtered.map(c => ({ id: c.id, name: c.name, skills: c.skills, cgpa: c.cgpa, score: c.score, year: c.year, internships: c.internships })))}

Return ONLY valid JSON (no markdown):
{
  "rankedIds": [<list of candidate ids in ranked order, best first>],
  "insights": {
    "<candidate_name>": "<one-line AI insight about why they fit or don't fit the role>"
  },
  "topPick": "<name of the single best candidate and why in one sentence>"
}`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 600,
      temperature: 0.2,
    });

    const text = completion.choices[0].message.content || "{}";
    const clean = text.replace(/```json|```/g, "").trim();
    const aiResult = JSON.parse(clean);

    const ranked = aiResult.rankedIds
      ? aiResult.rankedIds.map((id: number) => {
          const c = filtered.find(f => f.id === id);
          return c ? { ...c, aiInsight: aiResult.insights?.[c.name] || "" } : null;
        }).filter(Boolean)
      : filtered.map(c => ({ ...c, aiInsight: aiResult.insights?.[c.name] || "" }));

    return NextResponse.json({ candidates: ranked, topPick: aiResult.topPick, total: ranked.length });
  } catch (error: any) {
    console.error("Search API error:", error);
    return NextResponse.json({ error: error.message || "Search failed" }, { status: 500 });
  }
}