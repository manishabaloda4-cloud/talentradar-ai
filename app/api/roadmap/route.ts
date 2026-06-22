import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, score, skills, topRoles, improvements, branch, year } = body;

    const prompt = `You are a career coach AI for Redrob. Generate a personalized 30-day roadmap for this student to improve their hire-readiness score.

Student: ${name}
Current Score: ${score}/100
Branch: ${branch}
Year: ${year}
Current Skills: ${skills?.join(", ")}
Target Roles: ${topRoles?.join(", ")}
Areas to Improve: ${improvements?.join(", ")}

Return ONLY valid JSON (no markdown, no backticks):
{
  "roadmap": [
    {
      "week": 1,
      "title": "<week theme>",
      "tasks": ["<task1>", "<task2>", "<task3>"],
      "goal": "<what they achieve this week>"
    },
    {
      "week": 2,
      "title": "<week theme>",
      "tasks": ["<task1>", "<task2>", "<task3>"],
      "goal": "<what they achieve this week>"
    },
    {
      "week": 3,
      "title": "<week theme>",
      "tasks": ["<task1>", "<task2>", "<task3>"],
      "goal": "<what they achieve this week>"
    },
    {
      "week": 4,
      "title": "<week theme>",
      "tasks": ["<task1>", "<task2>", "<task3>"],
      "goal": "<what they achieve this week>"
    }
  ],
  "projectedScore": <estimated new score after 30 days>,
  "keyFocus": "<single most important thing to focus on>"
}`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1000,
      temperature: 0.4,
    });

    const text = completion.choices[0].message.content || "{}";
    const clean = text.replace(/```json|```/g, "").trim();
    const result = JSON.parse(clean);

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Roadmap API error:", error);
    return NextResponse.json({ error: error.message || "Failed to generate roadmap" }, { status: 500 });
  }
}
