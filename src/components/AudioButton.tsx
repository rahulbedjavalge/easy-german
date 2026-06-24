"use client";

import { useState } from "react";
import { Volume2 } from "lucide-react";
import { speakGerman } from "@/lib/speech";

type AudioButtonProps = {
  text: string;
  label?: string;
  rate?: number;
  compact?: boolean;
  className?: string;
};

export function AudioButton({ text, label = "Listen", rate = 1.08, compact = false, className = "" }: AudioButtonProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  function speak() {
    setIsSpeaking(true);
    const didStart = speakGerman(text, {
      rate,
      onEnd: () => setIsSpeaking(false)
    });
    if (!didStart) setIsSpeaking(false);
  }

  return (
    <button
      type="button"
      onClick={speak}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white font-bold text-slate-700 shadow-sm transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 ${
        compact ? "h-8 px-2 text-xs" : "px-4 py-3 text-sm"
      } ${className}`}
      aria-label={`${label}: ${text}`}
    >
      <Volume2 size={compact ? 14 : 17} />
      {compact ? null : isSpeaking ? "Playing" : label}
    </button>
  );
}
