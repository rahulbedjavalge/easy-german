import { LessonLibrary } from "@/components/LessonLibrary";
import { PageHeader } from "@/components/PageHeader";
import { lessons } from "@/data/lessons";

export default function LessonsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Lessons"
        title="Stories for real German situations"
        description="Filter by level and category, then open a scenario with sentence translations, word meanings, explanations, vocabulary, and quiz rewards."
      />
      <LessonLibrary lessons={lessons} />
    </div>
  );
}
