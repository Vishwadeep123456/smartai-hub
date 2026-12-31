
import { Bot, User, Copy, Check } from "lucide-react";
import { useState } from "react";

function Message({ role, content, time }) {
  const [copied, setCopied] = useState(false);

  const isAssistant = role === "assistant";

  // Copy message
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 1500);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  return (
    <div className={`message ${isAssistant ? "assistant" : "user"}`}>

      {/* Avatar */}
      <div className="message-avatar">
        {isAssistant ? <Bot size={21} /> : <User size={21} />}
      </div>

      {/* Message Content */}
      <div className="message-body">

        <div className="message-header">
          <strong>
            {isAssistant ? "SmartAI" : "You"}
          </strong>

          {time && <span>{time}</span>}
        </div>

        <div className="message-text">
          {content}
        </div>

        {/* Copy Button */}
        <button
          type="button"
          className="copy-message-btn"
          onClick={handleCopy}
          title="Copy message"
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
          {copied ? "Copied" : "Copy"}
        </button>

      </div>
    </div>
  );
}

export default Message;
