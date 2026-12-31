
import { useState } from "react";
import { Send } from "lucide-react";

function ChatInput({ onSendMessage, loading }) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!message.trim() || loading) return;

    onSendMessage(message.trim());
    setMessage("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full items-center gap-3 rounded-2xl border border-slate-700 bg-slate-900 p-3 shadow-lg transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20"
    >
      <input
        type="text"
        placeholder="Ask anything..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        disabled={loading}
        className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500 disabled:cursor-not-allowed disabled:opacity-50 sm:text-base"
      />

      <button
        type="submit"
        disabled={!message.trim() || loading}
        aria-label="Send message"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md transition hover:scale-105 hover:shadow-blue-500/30 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
      >
        <Send size={20} />
      </button>
    </form>
  );
}

export default ChatInput;
