import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, college, year, branch, cgpa, skills, projects, certifications, github, internships, state } = body;

    const prompt = `You are an expert hiring AI for Redrob, India's leading hiring platform. Evaluate this student profile and return a JSON response only.

Student Profile:
- Name: ${name}
- College: ${college}
- Year: ${year}
- Branch: ${branch}
- CGPA: ${cgpa}/10
- Skills: ${skills?.join(", ")}
- Projects: ${projects || "None mentioned"}
- Certifications: ${certifications || "None"}
- GitHub: ${github || "Not provided"}
- Internships: ${internships || "None"}
- State: ${state || "Not mentioned"}

Evaluate and return ONLY valid JSON (no markdown, no backticks) with this exact structure:
{
  "score": <number 0-100>,
  "grade": "<S/A/B/C/D>",
  "gradeLabel": "<Elite Talent/High Potential/Rising Star/Developing/Early Stage>",
  "breakdown": {
    "academicScore": <0-25>,
    "skillsScore": <0-25>,
    "projectsScore": <0-25>,
    "experienceScore": <0-25>
  },
  "strengths": ["<strength1>", "<strength2>", "<strength3>"],
  "improvements": ["<improvement1>", "<improvement2>", "<improvement3>"],
  "recruiterNote": "<2 sentence note a recruiter would see about this candidate>",
  "topRoles": ["<role1>", "<role2>", "<role3>"]
}`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 800,
      temperature: 0.3,
    });

    const text = completion.choices[0].message.content || "{}";
    const clean = text.replace(/```json|```/g, "").trim();
    const result = JSON.parse(clean);

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Score API error:", error);
    return NextResponse.json({ error: error.message || "Failed to score profile" }, { status: 500 });
  }
}
