import React, { useState, useRef, useEffect } from "react";
import { Send, X, Sparkles, GraduationCap } from "lucide-react";
import "./AiAssistantChat.css";

/**
 * SkillForge AI - "Try AI Assistant" chatbot
 * Pure frontend, calls the Anthropic API directly (no backend needed).
 * Plain CSS is used (no Tailwind required) — see AiAssistantChat.css.
 */

const BOT_NAME = "Forge";

const SYSTEM_PROMPT = `You are Forge, the friendly AI learning assistant for SkillForge AI,
an online school that teaches Web Development, AI, and Data Science through
interactive, project-based courses with a personal AI learning assistant built in.
Keep answers short (2-4 sentences), warm, and helpful. If you don't know a specific
detail (like exact pricing or dates), say so honestly and suggest the person check
the Program or Contact us page instead of making something up.`;

async function getBotReply(history) {
 const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: history.map((m) => ({
        role: m.role === "bot" ? "assistant" : "user",
        content: m.text,
      })),
    }),
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  const data = await response.json();
  const textBlock = data.content?.find((block) => block.type === "text");
  return textBlock?.text || "Sorry, I couldn't come up with a reply just now.";
}

export default function AiAssistantChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! I'm Forge, your personal AI learning assistant. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, isOpen]);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg = { role: "user", text: trimmed };
    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    setInput("");
    setIsTyping(true);

    try {
      const reply = await getBotReply(updatedHistory);
      setMessages((prev) => [...prev, { role: "bot", text: reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "Hmm, I ran into an issue reaching the assistant. Please try again in a moment.",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {!isOpen && (
        <button className="ai-trigger-btn" onClick={() => setIsOpen(true)}>
          Try AI Assistant <span aria-hidden="true">→</span>
        </button>
      )}

      {isOpen && (
        <div className="ai-chat-window">
          <div className="ai-chat-header">
            <div className="ai-chat-header-left">
              <div className="ai-chat-avatar">
                <GraduationCap size={18} />
              </div>
              <div>
                <p className="ai-chat-name">{BOT_NAME}</p>
                <p className="ai-chat-subtitle">
                  <Sparkles size={10} /> AI Assistant
                </p>
              </div>
            </div>
            <button
              className="ai-chat-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </div>

          <div className="ai-chat-messages" ref={scrollRef}>
            {messages.map((msg, i) => (
              <div className={`ai-msg-row ${msg.role}`} key={i}>
                <div className={`ai-msg-bubble ${msg.role}`}>{msg.text}</div>
              </div>
            ))}

            {isTyping && (
              <div className="ai-msg-row bot">
                <div className="ai-typing-dots">
                  <span className="ai-typing-dot" />
                  <span className="ai-typing-dot" />
                  <span className="ai-typing-dot" />
                </div>
              </div>
            )}
          </div>

          <div className="ai-chat-input-bar">
            <input
              type="text"
              className="ai-chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
            />
            <button
              className="ai-chat-send-btn"
              onClick={handleSend}
              disabled={!input.trim()}
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
