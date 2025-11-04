import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config({ path: '.env' });

const app = express();
app.use(express.json());

app.post("/api/gemini", async (req, res) => {
  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY,
        },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: req.body.prompt }] }],
        }),
      }
    );

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("❌ Gemini request failed:", err);
    res.status(500).json({ error: "Gemini request failed" });
  }
});

app.listen(8080, () => {
  console.log("✅ Server running on http://localhost:8080");
});