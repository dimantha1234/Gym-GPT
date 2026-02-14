import { useState } from "react";
import { Send, Loader2 } from "lucide-react";

export default function ChatInput({ onSend, disabled }) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="p-4 bg-neutral-950 border-t border-white/10 relative z-20">
      <div className="max-w-3xl mx-auto relative flex items-center shadow-2xl">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask for a split, form check, or warm-up..."
          disabled={disabled}
          className="w-full bg-neutral-900 text-white placeholder-neutral-500 rounded-2xl py-4 pl-6 pr-14 border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 transition-all text-sm shadow-inner disabled:opacity-50 disabled:cursor-not-allowed"
        />

        <button
          onClick={handleSend}
          disabled={disabled || !input.trim()}
          className="absolute right-2 p-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all disabled:opacity-0 disabled:scale-90 shadow-lg shadow-blue-900/20"
        >
          {disabled ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <Send size={18} />
          )}
        </button>
      </div>

      {/* Mini Footer inside the input area */}
      <div className="mt-4 text-center">
        <p className="text-[10px] text-neutral-600">
          Build Legacy. Train Hard.{" "}
          <span className="text-neutral-500">v1.0.0</span>
        </p>
      </div>
    </div>
  );
}
