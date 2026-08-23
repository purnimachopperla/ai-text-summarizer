import express from "express";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.post("/api/summarize", async (req, res) => {

    try {
        const { text, mode } = req.body;

        if (!text || !text.trim()) {
            return res.status(400).json({
                error: "Please provide some text."
            });
        }

        let instruction = "";

        if (mode === "brief") {
            instruction = "Summarize the following text in exactly 2 sentences.";
        } else if (mode === "medium") {
            instruction = "Summarize the following text in one clear paragraph.";
        } else {
            instruction = "Summarize the following text in detailed key points.";
        }

        const prompt = `${instruction}

Text to summarize:
${text}`;

        const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": process.env.GEMINI_API_KEY
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                {
                                    text: prompt
                                }
                            ]
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error(data);

            return res.status(response.status).json({
                error: "Gemini API request failed."
            });
        }

        const summary =
            data.candidates?.[0]?.content?.parts?.[0]?.text || "";

        res.json({ summary });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Server error."
        });
    }
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});