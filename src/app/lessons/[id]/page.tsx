import Link from "next/link";
import { notFound } from "next/navigation";
import { BookmarkPlus, Gift, HelpCircle, Info } from "lucide-react";
import { AudioButton } from "@/components/AudioButton";
import { LessonSentenceBlock } from "@/components/LessonSentenceBlock";
import { PageHeader } from "@/components/PageHeader";
import { PronunciationPractice } from "@/components/PronunciationPractice";
import { getLesson, lessons } from "@/data/lessons";

export function generateStaticParams() {
  return lessons.map((lesson) => ({ id: lesson.id }));
}

export default async function LessonReaderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lesson = getLesson(id);
  if (!lesson) notFound();
  const fullGermanStory = lesson.sentences.map((sentence) => sentence.german).join(" ");

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader eyebrow={`${lesson.level} | ${lesson.category}`} title={lesson.title} description={lesson.description} />
      <div className="mb-6 grid gap-4 rounded-lg border border-brand-100 bg-brand-50 p-5 shadow-sm md:grid-cols-[1fr_0.8fr]">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold text-brand-800">
            <Info size={16} />
            Why this scenario matters
          </p>
          <p className="mt-2 leading-7 text-brand-900">{lesson.scenarioWhy}</p>
        </div>
        <div className="rounded-lg bg-white p-4">
          <p className="flex items-center gap-2 text-sm font-bold text-slate-950">
            <Gift size={16} className="text-brand-600" />
            Reward
          </p>
          <p className="mt-2 text-sm text-slate-600">
            {lesson.reward.xp} XP | {lesson.reward.badge} | {lesson.reward.practiceCredit}
          </p>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-3">
        <AudioButton text={fullGermanStory} label="Listen full lesson" rate={1.0} />
        <AudioButton text={fullGermanStory} label="Slow full lesson" rate={0.78} />
        <Link href="/quiz" className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-3 text-sm font-bold text-white">
          <HelpCircle size={17} /> Quiz
        </Link>
      </div>
      <article className="space-y-5">
        {lesson.sentences.map((sentence, index) => (
          <LessonSentenceBlock key={sentence.id} sentence={sentence} position={index + 1} />
        ))}
      </article>
      <section className="mt-8 rounded-lg border border-slate-100 bg-white p-5 shadow-soft">
        <h2 className="font-bold text-slate-950">Vocabulary</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {lesson.vocabulary.map((item) => (
            <button key={item.word} className="rounded-lg border border-slate-200 p-4 text-left transition hover:border-brand-300 hover:bg-brand-50">
              <span className="font-bold text-slate-950">{item.word}</span>
              <span className="mt-1 block text-sm text-slate-500">{item.meaning}</span>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand-700">
                <BookmarkPlus size={14} /> Save word
              </span>
            </button>
          ))}
        </div>
      </section>
      <PronunciationPractice sentences={lesson.sentences} />
      <section className="mt-6 rounded-lg border border-brand-100 bg-brand-50 p-5">
        <h2 className="font-bold text-brand-900">Grammar note</h2>
        <p className="mt-2 leading-7 text-brand-900">{lesson.grammarNote}</p>
      </section>
      <section className="mt-6 rounded-lg border border-slate-100 bg-white p-5 shadow-sm">
        <h2 className="font-bold text-slate-950">Culture and context</h2>
        <p className="mt-2 leading-7 text-slate-600">{lesson.cultureNote}</p>
      </section>
    </div>
  );
}
