
import { useEffect, useRef } from "react";
import { Bot, User } from "lucide-react";

function ChatWindow({ messages, loading }) {
  const chatEndRef = useRef(null);

  // Automatically scroll to latest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  return (
    <div className="flex h-full min-h-[400px] flex-col gap-5 overflow-y-auto bg-slate-950 px-4 py-6 sm:px-6">

      {/* Empty Chat */}
      {messages.length === 0 && (
        <div className="flex flex-1 flex-col items-center justify-center py-16 text-center">

          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-400 shadow-lg shadow-blue-500/10">
            <Bot size={45} />
          </div>

          <h3 className="mb-2 text-2xl font-bold text-white">
            Welcome to SmartAI Hub
          </h3>

          <p className="max-w-sm text-sm leading-6 text-slate-400">
            Ask anything and start your conversation.
            Your personal AI assistant is ready to help.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {["Ask a question", "Generate content", "Learn something new"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs text-slate-400"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      )}

      {/* Chat Messages */}
      {messages.map((msg, index) => {
        const isAssistant = msg.role === "assistant";

        return (
          <div
            key={msg._id || index}
            className={`flex w-full items-start gap-3 ${
              isAssistant ? "justify-start" : "justify-end"
            }`}
          >
            {/* Assistant Avatar */}
            {isAssistant && (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-md">
                <Bot size={20} />
              </div>
            )}

            {/* Message Content */}
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm sm:max-w-[75%] ${
                isAssistant
                  ? "rounded-tl-sm border border-slate-700 bg-slate-900 text-slate-200"
                  : "rounded-tr-sm bg-gradient-to-br from-blue-600 to-purple-600 text-white"
              }`}
            >
              <strong className="mb-2 block text-xs font-bold opacity-80">
                {isAssistant ? "SmartAI" : "You"}
              </strong>

              <p className="whitespace-pre-wrap break-words text-sm leading-7">
                {msg.content}
              </p>
            </div>

            {/* User Avatar */}
            {!isAssistant && (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-700 text-white">
                <User size={20} />
              </div>
            )}
          </div>
        );
      })}

      {/* AI Thinking Indicator */}
      {loading && (
        <div className="flex items-start gap-3">

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white">
            <Bot size={20} />
          </div>

          <div className="rounded-2xl rounded-tl-sm border border-slate-700 bg-slate-900 px-4 py-3">
            <strong className="mb-2 block text-xs text-slate-400">
              SmartAI
            </strong>

            <div className="flex items-center gap-2 text-sm text-slate-400">
              <span>Thinking</span>

              <span className="flex gap-1">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-400" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-400 [animation-delay:150ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-400 [animation-delay:300ms]" />
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Auto Scroll Reference */}
      <div ref={chatEndRef} />

    </div>
  );
}

export default ChatWindow;
