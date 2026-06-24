import Link from "next/link";
import { ArrowRight, Clock, Trophy } from "lucide-react";
import type { Lesson } from "@/data/lessons";

export function LessonCard({ lesson }: { lesson: Lesson }) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-slate-100 bg-white p-5 shadow-soft">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="rounded-md bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-700">
          {lesson.level}
        </span>
        <div className="flex flex-wrap justify-end gap-2">
          <span className="text-xs font-medium text-slate-500">{lesson.category}</span>
          <span className="text-xs font-medium text-slate-400">{lesson.difficulty}</span>
        </div>
      </div>
      <h3 className="text-lg font-bold text-slate-950">{lesson.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{lesson.description}</p>
      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <div className="flex flex-wrap gap-3">
          <span className="flex items-center gap-1.5 text-sm text-slate-500">
            <Clock size={16} />
            {lesson.minutes} min
          </span>
          <span className="flex items-center gap-1.5 text-sm text-slate-500">
            <Trophy size={16} />
            {lesson.xp} XP
          </span>
        </div>
        <Link
          href={`/lessons/${lesson.id}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700"
        >
          Read <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
