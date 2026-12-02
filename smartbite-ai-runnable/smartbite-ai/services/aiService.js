const GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

async function generateFoodRecommendations(preferences) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    const error = new Error("GEMINI_API_KEY is missing. Add it to your .env file.");
    error.statusCode = 500;
    throw error;
  }

  const prompt = `
You are SmartBite, a helpful food recommendation assistant.
Suggest exactly three food dishes based on these user preferences:
"${preferences}"

For each suggestion, include:
- Dish name
- Approximate price in INR
- A short reason it matches the preferences

Be concise. Treat prices as estimates, not verified restaurant prices.
If the preferences are unclear, ask one short clarifying question.
`;

  const response = await fetch(GEMINI_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey
    },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 500
      }
    })
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      result.error?.message || `Gemini API returned HTTP ${response.status}`;
    const error = new Error(message);
    error.statusCode = response.status === 429 ? 429 : 502;
    throw error;
  }

  const text = result.candidates?.[0]?.content?.parts
    ?.map((part) => part.text || "")
    .join("")
    .trim();

  if (!text) {
    throw new Error("Gemini returned an empty response.");
  }

  return text;
}

module.exports = { generateFoodRecommendations };
