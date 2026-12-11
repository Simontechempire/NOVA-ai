import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STYLES = JSON.parse(fs.readFileSync(path.join(__dirname, "../../shared/styles.json"), "utf8"));

router.get("/", (req, res) => {
  const list = Object.entries(STYLES).map(([id, v]) => ({ id, name: v.name, emoji: v.emoji }));
  res.json(list);
});

export default router;
