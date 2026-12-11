import express from "express";
import Groq from "groq-sdk";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const STYLES = JSON.parse(fs.readFileSync(path.join(__dirname, "../../shared/styles.json"), "utf8"));

router.post("/", async (req, res) => {
  const { message, style = "normal", model = "groq" } = req.body;
  if (!message) return res.json({ reply: "Please type a message." });
  const system = STYLES[style]?.prompt || STYLES.normal.prompt;

  try {
    if (model === "groq") {
      const chat = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: `You are Nova AI. ${system}` },
          { role: "user", content: message }
        ]
      });
      return res.json({ reply: chat.choices[0].message.content });
    } else {
      const m = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
      const result = await m.generateContent(`You are Nova AI. ${system}\nUser: ${message}`);
      return res.json({ reply: result.response.text() });
    }
  } catch (e) {
    return res.json({ reply: "Nova AI Error: " + e.message });
  }
});

export default router;
