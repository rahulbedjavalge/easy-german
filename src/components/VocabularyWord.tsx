import { AudioButton } from "@/components/AudioButton";
import type { VocabularyItem } from "@/data/lessons";

type Props = VocabularyItem & {
  lessonTitle?: string;
  level?: string;
};

export function VocabularyWord({ word, meaning, example, status, lessonTitle, level }: Props) {
  return (
    <div className="rounded-lg border border-slate-100 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-bold text-slate-950">{word}</h3>
          <p className="text-sm text-slate-500">{meaning}</p>
        </div>
        <div className="flex items-center gap-2">
          <AudioButton text={word} label={`Listen to ${word}`} compact />
          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
            {status}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-start gap-2">
        <p className="flex-1 text-sm leading-6 text-slate-600">{example}</p>
        <AudioButton text={example} label="Listen to example" compact />
      </div>
      {lessonTitle ? (
        <p className="mt-3 text-xs font-medium text-brand-700">
          {level} | {lessonTitle}
        </p>
      ) : null}
    </div>
  );
}
