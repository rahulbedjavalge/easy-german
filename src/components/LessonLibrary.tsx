"use client";

import { useMemo, useState } from "react";
import { LessonCard } from "@/components/LessonCard";
import type { Lesson, LessonCategory, LessonLevel } from "@/data/lessons";

const levels: Array<LessonLevel | "All"> = ["All", "A1", "A2", "B1", "B2"];
const categories: Array<LessonCategory | "All"> = ["All", "Daily life", "Job", "Apartment", "Visa", "Travel", "German culture"];

export function LessonLibrary({ lessons }: { lessons: Lesson[] }) {
  const [activeLevel, setActiveLevel] = useState<LessonLevel | "All">("All");
  const [activeCategory, setActiveCategory] = useState<LessonCategory | "All">("All");

  const filteredLessons = useMemo(
    () =>
      lessons.filter((lesson) => {
        const levelMatches = activeLevel === "All" || lesson.level === activeLevel;
        const categoryMatches = activeCategory === "All" || lesson.category === activeCategory;
        return levelMatches && categoryMatches;
      }),
    [activeCategory, activeLevel, lessons]
  );

  return (
    <div>
      <div className="mb-6 space-y-3">
        <div className="flex flex-wrap gap-2">
          {levels.map((level) => (
            <button
              key={level}
              onClick={() => setActiveLevel(level)}
              className={`rounded-lg px-3 py-2 text-sm font-bold transition ${
                activeLevel === level ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-700 hover:bg-brand-100"
              }`}
            >
              {level}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-lg border px-3 py-2 text-sm font-semibold transition ${
                activeCategory === category
                  ? "border-slate-950 bg-slate-950 text-white"
                  : "border-slate-200 text-slate-600 hover:border-brand-300 hover:bg-brand-50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-5 rounded-lg border border-slate-100 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">
        Showing {filteredLessons.length} of {lessons.length} real-life scenarios
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {filteredLessons.map((lesson) => (
          <LessonCard key={lesson.id} lesson={lesson} />
        ))}
      </div>
    </div>
  );
}
