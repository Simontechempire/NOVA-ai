import express from "express";
const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    { id: "groq", name: "Nova Fast", desc: "Groq - Super Fast", model: "llama-3.3-70b-versatile" },
    { id: "gemini", name: "Nova Smart", desc: "Gemini - Smart & Long", model: "gemini-2.0-flash" }
  ]);
});

export default router;
