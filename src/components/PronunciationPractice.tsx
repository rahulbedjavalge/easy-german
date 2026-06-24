"use client";

import { useState } from "react";
import { CheckCircle2, Mic, RotateCcw } from "lucide-react";
import { AudioButton } from "@/components/AudioButton";
import type { LessonSentence } from "@/data/lessons";

const practiceSteps = [
  "Listen once without reading English",
  "Repeat slowly out loud",
  "Repeat at normal speed",
  "Read without English",
  "Use the sentence in your own voice"
];

export function PronunciationPractice({ sentences }: { sentences: LessonSentence[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});
  const activeSentence = sentences[activeIndex];

  function toggleStep(step: string) {
    setCompletedSteps((current) => ({ ...current, [step]: !current[step] }));
  }

  function nextSentence() {
    setActiveIndex((current) => (current + 1) % sentences.length);
    setCompletedSteps({});
  }

  return (
    <section className="mt-8 rounded-lg border border-slate-100 bg-white p-5 shadow-soft">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-brand-700">
            <Mic size={16} />
            Pronunciation practice
          </p>
          <h2 className="mt-2 text-xl font-bold text-slate-950">Listen, repeat, then speak from memory</h2>
          <p className="mt-2 leading-7 text-slate-600">
            Browser audio gives you a free German model voice now. Later this can connect to high-quality TTS and microphone feedback.
          </p>
        </div>
        <button
          type="button"
          onClick={nextSentence}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 py-3 text-sm font-bold text-white"
        >
          <RotateCcw size={16} />
          Next sentence
        </button>
      </div>

      <div className="mt-5 rounded-lg bg-slate-50 p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
          Sentence {activeIndex + 1} of {sentences.length}
        </p>
        <p className="mt-2 text-lg font-semibold leading-8 text-slate-950">{activeSentence.german}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <AudioButton text={activeSentence.german} label="Normal" rate={1.08} />
          <AudioButton text={activeSentence.german} label="Slow" rate={0.78} />
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {practiceSteps.map((step) => {
          const isDone = completedSteps[step];
          return (
            <button
              key={step}
              type="button"
              onClick={() => toggleStep(step)}
              className={`flex items-center gap-3 rounded-lg border p-4 text-left text-sm font-semibold transition ${
                isDone ? "border-brand-200 bg-brand-50 text-brand-800" : "border-slate-200 text-slate-700 hover:border-brand-300 hover:bg-brand-50"
              }`}
            >
              <CheckCircle2 className={isDone ? "text-brand-600" : "text-slate-300"} size={18} />
              {step}
            </button>
          );
        })}
      </div>
    </section>
  );
}
