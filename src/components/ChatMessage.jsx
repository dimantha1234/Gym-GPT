import ReactMarkdown from "react-markdown";
import { User, Bot } from "lucide-react";

export default function ChatMessage({ role, text }) {
  const isUser = role === "user";

  return (
    <div
      className={`flex gap-4 ${isUser ? "flex-row-reverse" : ""} mb-6 w-full px-2`}
    >
      {/* Icon */}
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-lg ${isUser ? "bg-blue-600 text-white" : "bg-neutral-800 text-blue-400"}`}
      >
        {isUser ? <User size={20} /> : <Bot size={20} />}
      </div>

      {/* Bubble */}
      <div
        className={`max-w-[80%] px-5 py-3 rounded-2xl text-[15px] shadow-2xl border
        ${
          isUser
            ? "bg-blue-600 border-blue-500 text-white font-medium rounded-tr-none"
            : "bg-neutral-800 border-neutral-700 text-gray-100 rounded-tl-none"
        }
      `}
      >
        {isUser ? (
          /* USER: Plain text only to avoid Markdown bugs */
          <span style={{ color: "white", display: "block" }}>{text}</span>
        ) : (
          /* AI: Markdown for workout plans */
          <div className="prose prose-invert max-w-none prose-sm">
            <ReactMarkdown
              components={{
                p: ({ node, ...props }) => (
                  <p className="mb-2 last:mb-0 text-gray-200" {...props} />
                ),
                ul: ({ node, ...props }) => (
                  <ul
                    className="list-disc pl-4 mt-2 space-y-1 text-gray-300"
                    {...props}
                  />
                ),
                strong: ({ node, ...props }) => (
                  <strong className="text-blue-300 font-bold" {...props} />
                ),
              }}
            >
              {text}
            </ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
}
