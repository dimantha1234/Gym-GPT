import { useState, useRef, useEffect } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { Loader2 } from "lucide-react";

// Components
import Header from "./components/Header";
import ChatMessage from "./components/ChatMessage";
import ChatInput from "./components/ChatInput";

// 🔑 PASTE YOUR API KEY HERE
const API_KEY = "***REMOVED***";

const genAI = new GoogleGenerativeAI(API_KEY);
// We use "gemini-pro" because it is the most stable free model right now
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export default function App() {
  // 1. Load History from Local Storage
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("gym-gpt-history");
    return saved
      ? JSON.parse(saved)
      : [
          {
            role: "model",
            text: "Ready to crush it? What are we training today?",
          },
        ];
  });

  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // 2. Auto-Save & Auto-Scroll
  useEffect(() => {
    localStorage.setItem("gym-gpt-history", JSON.stringify(messages));
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // 3. Clear History Logic
  const clearHistory = () => {
    localStorage.removeItem("gym-gpt-history");
    setMessages([
      {
        role: "model",
        text: "Memory wiped. New block. What are we hitting today?",
      },
    ]);
  };

  // 4. Send Message Logic
  const handleSend = async (text) => {
    // Add User Message to Screen
    const userMessage = { role: "user", text: text };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // 🧠 THE TRICK: Manually inject the "System Prompt" into history
      // This forces the older 'gemini-pro' model to act like a coach
      const history = [
        {
          role: "user",
          parts: [
            {
              text: "Act as IronMind, an elite strength coach. Be concise, use bullet points, and focus on progressive overload. No fluff.",
            },
          ],
        },
        {
          role: "model",
          parts: [{ text: "Understood. I am IronMind. Ready to train." }],
        },
        // Add the actual conversation history
        ...messages.slice(1).map((msg) => ({
          role: msg.role === "model" ? "model" : "user",
          parts: [{ text: msg.text }],
        })),
      ];

      // Start Chat & Get Response
      const chat = model.startChat({ history });
      const result = await chat.sendMessage(text);
      const response = result.response.text();

      // Add AI Response to Screen
      setMessages((prev) => [...prev, { role: "model", text: response }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: "⚠️ Error: Server overloaded. Rest 60s and try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-neutral-950 text-white font-sans selection:bg-blue-500/30">
      {/* Header Component */}
      <Header onReset={clearHistory} />

      {/* Main Chat Area */}
      {/* Main Chat Area - Cleaned up background */}
      <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-neutral-950 relative">
        {/* We removed the absolute div that was causing the 'flicker'/unclear text */}
        {messages.map((msg, index) => (
          <ChatMessage key={index} role={msg.role} text={msg.text} />
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-neutral-900 px-4 py-3 rounded-2xl flex items-center gap-3 border border-white/5">
              <Loader2 size={18} className="animate-spin text-blue-500" />
              <span className="text-xs text-neutral-400 font-mono uppercase">
                Analyzing...
              </span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </main>

      {/* Input Component */}
      <ChatInput onSend={handleSend} disabled={isLoading} />
    </div>
  );
}
