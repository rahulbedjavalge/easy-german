import { Headphones, MessageCircle, Radio, Repeat2 } from "lucide-react";
import { ConversationPlayer } from "@/components/ConversationPlayer";
import { PageHeader } from "@/components/PageHeader";
import { conversationEpisodes } from "@/data/conversations";

export default function ConversationPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Conversation"
        title="Live German conversation practice"
        description="Podcast-style question and answer episodes for real situations. Listen to the whole dialog, replay each line, repeat useful phrases, and answer practical questions."
      />

      <div className="mb-8 grid gap-4 md:grid-cols-4">
        <div className="rounded-lg border border-slate-100 bg-white p-5 shadow-sm">
          <Radio className="text-brand-600" size={22} />
          <p className="mt-4 text-2xl font-bold text-slate-950">{conversationEpisodes.length}</p>
          <p className="mt-1 text-sm text-slate-500">podcast episodes</p>
        </div>
        <div className="rounded-lg border border-slate-100 bg-white p-5 shadow-sm">
          <Headphones className="text-brand-600" size={22} />
          <p className="mt-4 text-2xl font-bold text-slate-950">Line audio</p>
          <p className="mt-1 text-sm text-slate-500">fast replay per sentence</p>
        </div>
        <div className="rounded-lg border border-slate-100 bg-white p-5 shadow-sm">
          <MessageCircle className="text-brand-600" size={22} />
          <p className="mt-4 text-2xl font-bold text-slate-950">Q&A</p>
          <p className="mt-1 text-sm text-slate-500">questions after each dialog</p>
        </div>
        <div className="rounded-lg border border-slate-100 bg-white p-5 shadow-sm">
          <Repeat2 className="text-brand-600" size={22} />
          <p className="mt-4 text-2xl font-bold text-slate-950">Repeat</p>
          <p className="mt-1 text-sm text-slate-500">phrase practice loop</p>
        </div>
      </div>

      <section className="mb-8 rounded-lg border border-brand-100 bg-brand-50 p-6">
        <h2 className="text-xl font-bold text-brand-900">How to use it</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          {["Play episode", "Replay one line", "Repeat out loud", "Answer the podcast questions"].map((step, index) => (
            <div key={step} className="rounded-lg bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-brand-700">Step {index + 1}</p>
              <p className="mt-2 font-bold text-slate-950">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <ConversationPlayer />
    </div>
  );
}
