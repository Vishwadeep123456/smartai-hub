
import openai from "../config/openai.js";

// AI Chat Controller
export const generateAIResponse = async (req, res) => {
  try {
    // Frontend se user ka message lena
    const { message, history = [] } = req.body;

    // Message validation
    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid message",
      });
    }

    // Conversation history validate karna
    const validHistory = Array.isArray(history)
      ? history
          .filter(
            (item) =>
              ["user", "assistant"].includes(item.role) &&
              typeof item.content === "string"
          )
          .slice(-10)
          .map((item) => ({
            role: item.role,
            content: item.content,
          }))
      : [];

    // OpenAI API call
    const response = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are SmartAI Hub, a helpful, friendly and professional AI assistant. Give clear and useful answers.",
        },
        ...validHistory,
        {
          role: "user",
          content: message.trim(),
        },
      ],
    });

    // AI response
    const aiReply =
      response.choices[0]?.message?.content || "No response received.";

    // Frontend ko response bhejna
    return res.status(200).json({
      success: true,
      reply: aiReply,
      usage: response.usage || null,
    });
  } catch (error) {
    // Actual error terminal mein show hoga
    console.error("========== OPENAI ERROR ==========");
    console.error("Message:", error.message);
    console.error("Status:", error.status);
    console.error("Code:", error.code);
    console.error("Type:", error.type);
    console.error("===================================");

    // Development debugging ke liye
    return res.status(500).json({
      success: false,
      message: error.message || "AI response could not be generated",
    });
  }
};
