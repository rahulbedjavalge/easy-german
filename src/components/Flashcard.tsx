"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { AudioButton } from "@/components/AudioButton";
import type { VocabularyItem } from "@/data/lessons";

export function Flashcard({ words }: { words: VocabularyItem[] }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const current = words[index % words.length];

  function nextCard() {
    setIndex((value) => (value + 1) % words.length);
    setRevealed(false);
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="rounded-lg border border-slate-100 bg-white p-8 text-center shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">Card {index + 1} of {words.length}</p>
        <h2 className="mt-6 text-3xl font-bold text-slate-950">{current.word}</h2>
        <div className="mt-4 flex justify-center">
          <AudioButton text={current.word} label="Listen" rate={1.0} />
        </div>
        <p className="mt-5 min-h-12 text-lg text-slate-600">
          {revealed ? current.meaning : "Tap reveal when you are ready."}
        </p>
        <button
          onClick={() => setRevealed((value) => !value)}
          className="mt-8 rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-sm"
        >
          {revealed ? "Hide meaning" : "Reveal English"}
        </button>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {[
          { label: "Hard", detail: "soon" },
          { label: "Medium", detail: "later" },
          { label: "Easy", detail: "much later" }
        ].map((item) => (
          <button
            key={item.label}
            onClick={nextCard}
            className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-brand-200 hover:bg-brand-50"
          >
            <span className="block">{item.label}</span>
            <span className="mt-1 block text-xs font-medium text-slate-500">{item.detail}</span>
          </button>
        ))}
      </div>
      <button onClick={nextCard} className="mx-auto mt-4 flex items-center gap-2 text-sm font-semibold text-brand-700">
        <RotateCcw size={16} />
        Next card
      </button>
    </div>
  );
}
