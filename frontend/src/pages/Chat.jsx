
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

import {
  Bot,
  Plus,
  AlertCircle,
  Sparkles,
} from "lucide-react";

import ChatWindow from "../components/ChatWindow";
import ChatInput from "../components/ChatInput";

function Chat() {
  const { token, isAuthenticated } = useAuth();

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! Welcome to SmartAI Hub. I am your AI assistant. How can I help you today?",
    },
  ]);

  // Send Message to Real AI Backend
  const handleSendMessage = async (userText) => {
    if (!userText.trim() || loading) return;

    if (!isAuthenticated || !token) {
      setError("Please login first to use SmartAI.");
      return;
    }

    const cleanMessage = userText.trim();

    // Previous conversation history
    const history = messages
      .filter(
        (msg) =>
          ["user", "assistant"].includes(msg.role) &&
          typeof msg.content === "string"
      )
      .slice(-10)
      .map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

    // Add user message
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: cleanMessage,
      },
    ]);

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/ai/generate",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            message: cleanMessage,
            history,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "AI response could not be generated."
        );
      }

      if (!data.reply || typeof data.reply !== "string") {
        throw new Error("Invalid AI response received.");
      }

      // Add AI response
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
        },
      ]);

    } catch (error) {
      console.error("AI Chat Error:", error);

      setError(error.message || "Something went wrong.");

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, I could not generate a response. Please try again.",
        },
      ]);

    } finally {
      setLoading(false);
    }
  };

  // Start New Chat
  const handleNewChat = () => {
    setMessages([
      {
        role: "assistant",
        content: "Hello! How can I help you today?",
      },
    ]);

    setMessage("");
    setError("");
  };

  return (
    <div className="flex min-h-[calc(100vh-70px)] flex-col bg-slate-950 text-white">

      {/* Chat Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 bg-slate-900/70 px-5 py-5 sm:flex-row sm:items-center sm:px-8">

        <div className="flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/20">
            <Bot size={26} />
          </div>

          <div>
            <h2 className="flex items-center gap-2 text-xl font-bold">
              SmartAI Assistant
              <Sparkles size={17} className="text-blue-400" />
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Your personal AI assistant
            </p>
          </div>

        </div>

        <button
          type="button"
          onClick={handleNewChat}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl border border-blue-500/30 bg-blue-500/10 px-5 py-2.5 text-sm font-semibold text-blue-400 transition hover:bg-blue-500/20 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus size={18} />
          New Chat
        </button>

      </div>

      {/* Chat Messages */}
      <div className="flex min-h-[400px] flex-1 flex-col overflow-hidden">

        <ChatWindow
          messages={messages}
          loading={loading}
        />

      </div>

      {/* Error Message */}
      {error && (
        <div className="mx-4 mb-3 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400 sm:mx-8">
          <AlertCircle size={19} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Message Input */}
      <div className="border-t border-white/10 bg-slate-900/70 px-4 py-5 sm:px-8">

        <div className="mx-auto max-w-5xl">

          <ChatInput
            onSendMessage={handleSendMessage}
            loading={loading}
          />

          <p className="mt-3 text-center text-xs text-slate-500">
            SmartAI Hub can make mistakes. Please verify important information.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Chat;
