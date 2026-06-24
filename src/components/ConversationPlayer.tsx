"use client";

import { useMemo, useState } from "react";
import { MessageCircle, PlayCircle, Radio } from "lucide-react";
import { AudioButton } from "@/components/AudioButton";
import { conversationEpisodes } from "@/data/conversations";

export function ConversationPlayer() {
  const [activeId, setActiveId] = useState(conversationEpisodes[0].id);
  const activeEpisode = useMemo(
    () => conversationEpisodes.find((episode) => episode.id === activeId) ?? conversationEpisodes[0],
    [activeId]
  );
  const fullConversation = activeEpisode.turns
    .map((turn) => `${turn.speaker}: ${turn.german}`)
    .join(" ");

  return (
    <div className="grid gap-6 xl:grid-cols-[0.38fr_0.62fr]">
      <aside className="rounded-lg border border-slate-100 bg-white p-4 shadow-soft">
        <p className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-brand-700">
          <Radio size={16} />
          Episodes
        </p>
        <div className="space-y-2">
          {conversationEpisodes.map((episode) => (
            <button
              key={episode.id}
              type="button"
              onClick={() => setActiveId(episode.id)}
              className={`w-full rounded-lg border p-4 text-left transition ${
                activeEpisode.id === episode.id
                  ? "border-brand-300 bg-brand-50"
                  : "border-slate-100 bg-white hover:border-brand-200 hover:bg-brand-50"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-bold text-slate-600">{episode.level}</span>
                <span className="text-xs font-semibold text-slate-500">{episode.minutes} min</span>
              </div>
              <p className="mt-3 font-bold text-slate-950">{episode.title}</p>
              <p className="mt-1 text-sm leading-6 text-slate-500">{episode.goal}</p>
            </button>
          ))}
        </div>
      </aside>

      <section className="rounded-lg border border-slate-100 bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-brand-700">{activeEpisode.scenario}</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950">{activeEpisode.title}</h2>
            <p className="mt-2 leading-7 text-slate-600">{activeEpisode.setup}</p>
          </div>
          <AudioButton text={fullConversation} label="Play episode" rate={1.04} />
        </div>

        <div className="mt-5 space-y-4">
          {activeEpisode.turns.map((turn) => (
            <div key={turn.id} className="rounded-lg border border-slate-100 bg-slate-50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-600 text-sm font-black text-white">
                    {turn.speaker.slice(0, 1)}
                  </span>
                  <div>
                    <p className="font-bold text-slate-950">{turn.speaker}</p>
                    <p className="text-xs font-semibold text-slate-500">{turn.role}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <AudioButton text={turn.german} label="Line" rate={1.08} compact />
                  <AudioButton text={turn.german} label="Slow" rate={0.78} compact />
                </div>
              </div>
              <p className="mt-4 text-lg font-semibold leading-8 text-slate-950">{turn.german}</p>
              <p className="mt-2 leading-7 text-slate-500">{turn.english}</p>
              <p className="mt-3 rounded-lg bg-white p-3 text-sm leading-6 text-slate-600">{turn.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <section className="rounded-lg border border-brand-100 bg-brand-50 p-4">
            <p className="mb-3 flex items-center gap-2 font-bold text-brand-900">
              <MessageCircle size={17} />
              Podcast questions
            </p>
            <div className="space-y-3">
              {activeEpisode.questions.map((question) => (
                <div key={question.id} className="rounded-lg bg-white p-4">
                  <p className="font-bold text-slate-950">{question.question}</p>
                  <p className="mt-2 text-sm font-semibold text-brand-700">{question.bestAnswer}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{question.why}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-slate-100 p-4">
            <p className="mb-3 flex items-center gap-2 font-bold text-slate-950">
              <PlayCircle size={17} className="text-brand-600" />
              Repeat phrases
            </p>
            <div className="space-y-2">
              {activeEpisode.usefulPhrases.map((phrase) => (
                <div key={phrase} className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 p-3">
                  <p className="font-semibold text-slate-800">{phrase}</p>
                  <AudioButton text={phrase} label={`Listen to ${phrase}`} compact />
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
