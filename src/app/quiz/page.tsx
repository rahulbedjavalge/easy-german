import { QuizCard } from "@/components/QuizCard";
import { PageHeader } from "@/components/PageHeader";
import { mixedQuizQuestions } from "@/data/quiz";

const quizQuestions = mixedQuizQuestions.slice(0, 14);

export default function QuizPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Quiz"
        title="Finish first, then get your score"
        description="Answer all questions across multiple choice, fill-in-the-blank, translation, and best-reply prompts. Explanations unlock after you finish."
      />
      <QuizCard questions={quizQuestions} />
    </div>
  );
}
