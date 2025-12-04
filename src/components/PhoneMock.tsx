import { useEffect, useRef } from "react";
import { ChatMessage } from "../types";
import { ChatBubble } from "./ChatBubble";

interface PhoneMockProps {
  messages: ChatMessage[];
  isTyping: boolean;
}

export function PhoneMock({ messages, isTyping }: PhoneMockProps) {
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="flex items-center justify-center h-full p-4">
      {/* Phone Frame */}
      <div className="relative w-[320px] h-[640px] bg-black rounded-[40px] p-3 shadow-2xl">
        {/* Inner Screen */}
        <div className="relative w-full h-full bg-white rounded-[32px] overflow-hidden flex flex-col">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-7 bg-black rounded-b-2xl z-10" />

          {/* Status Bar */}
          <div className="h-12 bg-gray-50 flex items-end justify-center pb-1">
            <span className="text-xs font-semibold text-gray-600">Chrona</span>
          </div>

          {/* Chat Header */}
          <div className="px-4 py-3 bg-blue-500 text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-sm">Care Assistant</p>
                <p className="text-xs text-blue-100">AI Health Monitor</p>
              </div>
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 overflow-y-auto chat-scroll p-4 space-y-3 bg-gray-50">
            {messages.length === 0 && !isTyping && (
              <div className="flex items-center justify-center h-full">
                <p className="text-gray-400 text-sm text-center">
                  Press Play to start the demo
                </p>
              </div>
            )}

            {messages.map((message) => (
              <ChatBubble key={message.id} message={message} />
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start animate-fade-in">
                <div className="bg-blue-500 px-4 py-3 rounded-2xl rounded-bl-md">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-blue-200 rounded-full typing-dot" />
                    <div className="w-2 h-2 bg-blue-200 rounded-full typing-dot" />
                    <div className="w-2 h-2 bg-blue-200 rounded-full typing-dot" />
                  </div>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Input Area (decorative) */}
          <div className="p-3 bg-white border-t border-gray-200">
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-gray-100 rounded-full px-4 py-2">
                <span className="text-gray-400 text-sm">Message...</span>
              </div>
              <button className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
