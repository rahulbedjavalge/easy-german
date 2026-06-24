"use client";

import { useState } from "react";
import { BookmarkPlus, Languages, Lightbulb } from "lucide-react";
import { AudioButton } from "@/components/AudioButton";
import type { LessonSentence } from "@/data/lessons";

type LessonSentenceBlockProps = {
  sentence: LessonSentence;
  position: number;
};

export function LessonSentenceBlock({ sentence, position }: LessonSentenceBlockProps) {
  const [showEnglish, setShowEnglish] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [visibleMeanings, setVisibleMeanings] = useState<Record<string, boolean>>({});
  const [savedWords, setSavedWords] = useState<Record<string, boolean>>({});

  function toggleMeaning(german: string) {
    setVisibleMeanings((current) => ({ ...current, [german]: !current[german] }));
  }

  function toggleSaved(german: string) {
    setSavedWords((current) => ({ ...current, [german]: !current[german] }));
  }

  return (
    <section className="rounded-lg border border-slate-100 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">
          Sentence {position}
        </span>
        <div className="flex flex-wrap justify-end gap-2">
          <AudioButton text={sentence.german} label="Listen" rate={1.08} />
          <AudioButton text={sentence.german} label="Slow" rate={0.78} />
          <button
            onClick={() => setShowEnglish((value) => !value)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-brand-200 hover:bg-brand-50"
          >
            <Languages size={14} />
            English
          </button>
          <button
            onClick={() => setShowExplanation((value) => !value)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-brand-200 hover:bg-brand-50"
          >
            <Lightbulb size={14} />
            Why
          </button>
        </div>
      </div>

      <p className="text-lg font-semibold leading-8 text-slate-950">{sentence.german}</p>

      {showEnglish ? (
        <div className="mt-4 rounded-lg bg-brand-50 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-brand-700">English sentence</p>
          <p className="mt-1 leading-7 text-brand-900">{sentence.english}</p>
        </div>
      ) : null}

      {showExplanation ? (
        <div className="mt-4 rounded-lg bg-slate-50 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Why this appears here</p>
          <p className="mt-1 leading-7 text-slate-700">{sentence.explanation}</p>
        </div>
      ) : null}

      <div className="mt-5 flex flex-wrap gap-2">
        {sentence.wordTranslations.map((word) => {
          const isVisible = visibleMeanings[word.german];
          const isSaved = savedWords[word.german];

          return (
            <span key={word.german} className="inline-flex items-center overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
              <button
                onClick={() => toggleMeaning(word.german)}
                className="px-3 py-2 text-left text-xs font-bold text-slate-700 transition hover:bg-brand-50 hover:text-brand-700"
              >
                {word.german}
                {isVisible ? <span className="ml-1 font-semibold text-brand-700">-&gt; {word.english}</span> : null}
              </button>
              <button
                onClick={() => toggleSaved(word.german)}
                className={`grid h-8 w-8 place-items-center border-l border-slate-200 transition ${
                  isSaved ? "bg-brand-600 text-white" : "text-slate-400 hover:bg-brand-50 hover:text-brand-700"
                }`}
                aria-label={isSaved ? `Saved ${word.german}` : `Save ${word.german}`}
              >
                <BookmarkPlus size={14} />
              </button>
              <AudioButton text={word.german} label={`Listen to ${word.german}`} compact className="rounded-none border-0 border-l border-slate-200 shadow-none" />
            </span>
          );
        })}
      </div>
    </section>
  );
}
