
import Chat from "../models/Chat.js";
import openai from "../config/openai.js";

// =================================
// SEND MESSAGE AND GET AI RESPONSE
// =================================

export const sendMessage = async (req, res) => {
  try {
    const { message, chatId } = req.body;

    // Check message
    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a message",
      });
    }

    // Check logged-in user
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    let chat;

    // Find existing chat
    if (chatId) {
      chat = await Chat.findOne({
        _id: chatId,
        user: userId,
      });

      if (!chat) {
        return res.status(404).json({
          success: false,
          message: "Chat not found",
        });
      }
    } else {
      // Create new chat
      chat = new Chat({
        user: userId,
        messages: [],
      });
    }

    // Save user message
    chat.messages.push({
      role: "user",
      content: message.trim(),
    });

    // Prepare conversation history
    const messages = chat.messages.slice(-11).map((item) => ({
      role: item.role,
      content: item.content,
    }));

    // OpenAI API request
    const response = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",

      messages: [
        {
          role: "system",
          content:
            "You are SmartAI Hub, a helpful and professional AI assistant. Give clear and useful answers.",
        },
        ...messages,
      ],
    });

    // Get AI reply
    const aiReply =
      response.choices[0]?.message?.content ||
      "Sorry, I could not generate a response.";

    // Save AI response
    chat.messages.push({
      role: "assistant",
      content: aiReply,
    });

    // Update chat title
    if (chat.messages.length === 2) {
      chat.title = message.trim().slice(0, 50);
    }

    // Save conversation in MongoDB
    await chat.save();

    return res.status(200).json({
      success: true,
      message: "AI response generated successfully",
      chatId: chat._id,
      reply: aiReply,
      chat: chat,
    });

  } catch (error) {
    console.error("Chat Controller Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to process chat message",
    });
  }
};


// =================================
// GET ALL USER CHATS
// =================================

export const getAllChats = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    const chats = await Chat.find({
      user: userId,
    }).sort({ updatedAt: -1 });

    return res.status(200).json({
      success: true,
      count: chats.length,
      chats,
    });

  } catch (error) {
    console.error("Get Chats Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch chats",
    });
  }
};


// =================================
// GET SINGLE CHAT
// =================================

export const getChatById = async (req, res) => {
  try {
    const userId = req.user?.id;

    const chat = await Chat.findOne({
      _id: req.params.id,
      user: userId,
    });

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: "Chat not found",
      });
    }

    return res.status(200).json({
      success: true,
      chat,
    });

  } catch (error) {
    console.error("Get Single Chat Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch chat",
    });
  }
};


// =================================
// DELETE CHAT
// =================================

export const deleteChat = async (req, res) => {
  try {
    const userId = req.user?.id;

    const chat = await Chat.findOneAndDelete({
      _id: req.params.id,
      user: userId,
    });

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: "Chat not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Chat deleted successfully",
    });

  } catch (error) {
    console.error("Delete Chat Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete chat",
    });
  }
};
