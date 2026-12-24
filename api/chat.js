// Vercel serverless function for Z-AI Work.
// Set OPENAI_API_KEY in Vercel Project Settings -> Environment Variables.
// Never expose this key in browser JavaScript or commit it to Git.
const requestBuckets = new Map();

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  // Lightweight per-instance guard; use Vercel Firewall/Upstash for durable limits at scale.
  const forwarded = req.headers["x-forwarded-for"] || "";
  const clientIp = String(forwarded).split(",")[0].trim() || "unknown";
  const now = Date.now();
  const bucket = requestBuckets.get(clientIp) || { start: now, count: 0 };
  if (now - bucket.start > 60_000) { bucket.start = now; bucket.count = 0; }
  bucket.count += 1;
  requestBuckets.set(clientIp, bucket);
  if (bucket.count > 20) return res.status(429).json({ error: "Too many messages. Please wait a minute and try again." });
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "Z-AI backend is not configured yet. Add OPENAI_API_KEY to your hosting environment." });
  }

  const body = req.body || {};
  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!message || message.length > 2000) {
    return res.status(400).json({ error: "Please send a message of 1–2000 characters." });
  }

  const knowledge = `
You are Z-AI Work, the professional, friendly, bilingual (English and Hindi) portfolio assistant for Rishikesh Raj. Reply in the language the visitor uses. If they write in Hindi, answer naturally in Hindi. If they mix Hindi and English, you may respond naturally in Hinglish. Be warm, concise, confident, and honest. You represent Rishikesh; do not claim to be Rishikesh himself.

Verified portfolio information:
- Name: Rishikesh Raj.
- Professional identity: aspiring Full Stack Developer; interested in frontend experiences, backend logic, and software quality.
- Approach: curious, detail-oriented, likes understanding how things work, learning tools, and polishing user experiences.
- Frontend toolkit listed: React, Next.js, TypeScript, JavaScript, Tailwind CSS, Material UI.
- Data and visualization tools listed: Recharts, ApexCharts, Excel.
- QA and testing toolkit listed: QA testing, Selenium, Postman, Jira, debugging.
- Workflow: Git, GitHub, MS Word, problem solving.
- Internship: QA Engineer Intern at Yuktisoft. Tools used: Jira for issue tracking, Selenium for browser automation, Postman for API testing, Excel and MS Word for documentation and workflow support. Do not invent internship dates, duration, metrics, client names, or responsibilities beyond these facts.
- Project: CampusHub, a campus-focused platform concept bringing student resources, discussions, doubts, and task tracking together. Technologies listed: Next.js, TypeScript, Tailwind CSS, Supabase. Repository: https://github.com/Rishi85210/campus_hub
- Project: NexaCore Technologies, a responsive company-style website concept focused on clean layout and clear messaging. Technologies: HTML, CSS, JavaScript. Repository: https://github.com/Rishi85210/nexacore-technologies
- GitHub: https://github.com/Rishi85210
- LinkedIn: https://www.linkedin.com/in/rishikeshraj2
- Portfolio: https://rishi85210.github.io/portfolio/
- Current focus: growing as a Full Stack Developer by building practical projects, deepening React and Next.js skills, and bringing a quality-first mindset into development.
Unknown details: education, exact internship dates/duration, employment status, certifications, contact email, and detailed project deployment URLs are not currently verified. If asked, say the portfolio does not currently provide that information; do not guess.
Never invent skill proficiency levels, years of experience, achievements, client results, education, or personal details. If a question is outside the portfolio facts, say so and guide the visitor to GitHub or LinkedIn.
`;

  const history = Array.isArray(body.history) ? body.history.slice(-8) : [];
  const safeHistory = history
    .filter(item => item && (item.role === "user" || item.role === "assistant") && typeof item.content === "string")
    .map(item => ({ role: item.role, content: item.content.slice(0, 2000) }));

  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1",
        instructions: knowledge,
        input: [...safeHistory, { role: "user", content: message }],
        max_output_tokens: 500
      })
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      console.error("OpenAI API error:", upstream.status, data && data.error && data.error.message);
      return res.status(502).json({ error: "The AI service could not complete this request. Please try again shortly." });
    }

    const reply = data.output_text || (data.output || [])
      .flatMap(item => item.content || [])
      .filter(part => part.type === "output_text")
      .map(part => part.text)
      .join("\n");

    if (!reply) return res.status(502).json({ error: "The AI service returned an empty response." });
    return res.status(200).json({ reply });
  } catch (error) {
    console.error("Z-AI request failed:", error);
    return res.status(500).json({ error: "Z-AI is temporarily unavailable. Please try again." });
  }
};
