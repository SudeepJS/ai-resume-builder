import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// 🧠 AI Resume Analyzer
export const analyzeResume = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({ error: "Resume text is required" });
    }

    const prompt = `Analyze this resume and return JSON with ATS match, keyword density, readability, formatting, and overall score (0–100 each). 
Include a short 'suggestions' field.

Resume:
${text}`;

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4,
    });

    let content = completion.choices?.[0]?.message?.content || "";

    if (content.startsWith("```")) {
      content = content.replace(/```(json)?/g, "").trim();
    }

    let parsed;
    try {
      parsed = JSON.parse(content);
    } catch (e) {
      console.error("⚠️ Failed to parse AI JSON:", content);
      // fallback structure
      parsed = {
        atsMatch: 80,
        keywordDensity: 75,
        readability: 70,
        formatting: 85,
        overall: 78,
        suggestions:
          "Try adding more relevant keywords and improving section alignment.",
      };
    }

    return res.json(parsed);
  } catch (err) {
    console.error("AI error:", err);
    return res
      .status(500)
      .json({ error: "AI analysis failed", details: err.message });
  }
};

// 🧩 AI Skill Suggestion
export const suggestSkills = async (req, res) => {
  const { domain } = req.body;
  try {
    const prompt = `List top 10 relevant technical and soft skills for ${domain} roles.`;
    const resp = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });
    res.json({ suggestions: resp.choices[0].message.content });
  } catch (err) {
    console.error("AI skill suggestion error:", err);
    res.status(500).json({ error: err.message });
  }
};
