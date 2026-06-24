import Link from "next/link";
import { ArrowRight, BookOpenText, BrainCircuit, MessageCircle, ShieldCheck } from "lucide-react";
import { LessonCard } from "@/components/LessonCard";
import { lessons } from "@/data/lessons";

const features = [
  { title: "Listen and repeat", text: "Hear German sentences, slow them down, repeat out loud, and practice before revealing English.", icon: BookOpenText },
  { title: "Words in context", text: "Save vocabulary from stories, hear pronunciation, and review each word with examples.", icon: BrainCircuit },
  { title: "Grammar that helps", text: "Short explanations tied to the sentence you just read, so rules feel useful right away.", icon: ShieldCheck },
  { title: "AI-ready tutor", text: "A clean chat interface is already prepared for corrections, roleplay, and speaking practice later.", icon: MessageCircle }
];

export default function HomePage() {
  const previewLesson = lessons[0];

  return (
    <div>
      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-20">
          <div className="flex flex-col justify-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-wide text-brand-700">German for life in Germany</p>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              DeutschFlow AI
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Learn German through realistic stories, workplace moments, apartment viewings, official appointments, vocabulary, flashcards, quizzes, and tutor practice.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/dashboard" className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-bold text-white shadow-sm">
                Start learning <ArrowRight size={17} />
              </Link>
              <Link href="/lessons" className="inline-flex items-center justify-center rounded-lg border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700">
                Browse lessons
              </Link>
            </div>
          </div>
          <div className="rounded-lg border border-slate-100 bg-slate-50 p-4 shadow-soft">
            <LessonCard lesson={previewLesson} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-lg border border-slate-100 bg-white p-5 shadow-sm">
              <feature.icon className="text-brand-600" size={22} />
              <h2 className="mt-4 font-bold text-slate-950">{feature.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-100 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-brand-700">Demo lesson preview</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-950">Read, compare, save, review.</h2>
            <p className="mt-3 leading-7 text-slate-600">
              Every lesson keeps German paragraphs close to English translations, with vocabulary and grammar right where learners need them.
            </p>
          </div>
          <div className="rounded-lg border border-slate-100 bg-white p-5 shadow-soft">
            <p className="font-semibold text-slate-950">{previewLesson.germanText[0]}</p>
            <p className="mt-2 text-sm text-slate-500">{previewLesson.englishTranslation[0]}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {previewLesson.vocabulary.map((item) => (
                <span key={item.word} className="rounded-md bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand-700">
                  {item.word}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {["Choose a real situation", "Read with support", "Review and level up"].map((step, index) => (
            <div key={step} className="rounded-lg border border-slate-100 bg-white p-5 shadow-sm">
              <p className="text-sm font-bold text-brand-700">Step {index + 1}</p>
              <h2 className="mt-2 font-bold text-slate-950">{step}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Build confidence with a focused loop of story, vocabulary, grammar, quiz, and review.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 text-white sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <h2 className="text-2xl font-bold">Ready for your next German moment?</h2>
            <p className="mt-2 text-slate-300">Start with today&apos;s lesson: listen, repeat, read, quiz, and review.</p>
          </div>
          <Link href="/dashboard" className="inline-flex items-center justify-center rounded-lg bg-brand-600 px-5 py-3 text-sm font-bold text-white">
            Open dashboard
          </Link>
        </div>
      </section>
    </div>
  );
}
