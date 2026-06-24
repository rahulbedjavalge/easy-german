"use client";

import { useRef, useState } from "react";
import { Send } from "lucide-react";

const starterPrompts = [
  "Correct my German",
  "Explain this grammar",
  "Help me prepare for job interview in German"
];

type ChatMessage = {
  id: string;
  role: "Tutor" | "You";
  text: string;
};

export function TutorChatMock() {
  const nextMessageId = useRef(1);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "Tutor",
      text: "Hallo! I can help you practice German with corrections, grammar, and realistic situations."
    }
  ]);
  const [input, setInput] = useState("");

  function sendMessage(text = input) {
    if (!text.trim()) return;
    const messageId = String(nextMessageId.current);
    nextMessageId.current += 1;
    setMessages((current) => [
      ...current,
      { id: `user-${messageId}`, role: "You", text },
      {
        id: `tutor-${messageId}`,
        role: "Tutor",
        text: "Mock reply: I would answer here with AI later. For now, try writing one German sentence and I will be ready to correct it once integration is added."
      }
    ]);
    setInput("");
  }

  return (
    <div className="rounded-lg border border-slate-100 bg-white shadow-soft">
      <div className="border-b border-slate-100 p-4">
        <p className="font-bold text-slate-950">AI Tutor</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {starterPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => sendMessage(prompt)}
              className="rounded-lg bg-brand-50 px-3 py-2 text-xs font-semibold text-brand-700"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-3 p-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`max-w-[88%] rounded-lg px-4 py-3 text-sm leading-6 ${
              message.role === "You"
                ? "ml-auto bg-slate-950 text-white"
                : "bg-slate-100 text-slate-700"
            }`}
          >
            <p className="mb-1 text-xs font-bold opacity-70">{message.role}</p>
            {message.text}
          </div>
        ))}
      </div>
      <div className="flex gap-2 border-t border-slate-100 p-4">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") sendMessage();
          }}
          placeholder="Write a sentence in German..."
          className="min-w-0 flex-1 rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
        />
        <button
          onClick={() => sendMessage()}
          className="grid h-12 w-12 place-items-center rounded-lg bg-brand-600 text-white shadow-sm"
          aria-label="Send message"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
