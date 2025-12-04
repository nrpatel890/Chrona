import { ChatMessage } from "../types";

interface ChatBubbleProps {
  message: ChatMessage;
}

export function ChatBubble({ message }: ChatBubbleProps) {
  const isAI = message.sender === "ai";

  return (
    <div
      className={`flex ${isAI ? "justify-start" : "justify-end"} animate-fade-in`}
    >
      <div
        className={`max-w-[80%] px-4 py-2 rounded-2xl ${
          isAI
            ? "bg-blue-500 text-white rounded-bl-md"
            : "bg-gray-200 text-gray-800 rounded-br-md"
        }`}
      >
        <p className="text-sm leading-relaxed">{message.text}</p>
      </div>
    </div>
  );
}
