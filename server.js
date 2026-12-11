import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import chatRoute from "./routes/chat.js";
import stylesRoute from "./routes/styles.js";
import modelsRoute from "./routes/models.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/chat", chatRoute);
app.use("/styles", stylesRoute);
app.use("/models", modelsRoute);

app.get("/", (req, res) => res.json({ name: "Nova AI", status: "online" }));

app.listen(process.env.PORT || 3000, () => {
  console.log("Nova AI running on http://localhost:3000");
});
