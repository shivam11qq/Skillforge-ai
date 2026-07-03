export default async function handler(req, res) {
  try {
    const { system, messages } = req.body;

    // Convert Anthropic-style messages into Gemini's format
    const contents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents,
          systemInstruction: system
            ? { parts: [{ text: system }] }
            : undefined,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    // Reshape Gemini's response to look like Anthropic's,
    // so the frontend code doesn't need to change.
    const text =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Sorry, I couldn't come up with a reply just now.";

    res.status(200).json({
      content: [{ type: "text", text }],
    });
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
}