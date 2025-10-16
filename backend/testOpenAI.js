import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const test = async () => {
  try {
    const r = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: "Say hello" }],
    });
    console.log("✅ OpenAI OK:", r.choices[0].message.content);
  } catch (e) {
    console.error("❌ OpenAI test failed:", e);
  }
};

test();
