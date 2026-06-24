import { Flashcard } from "@/components/Flashcard";
import { PageHeader } from "@/components/PageHeader";
import { savedWords } from "@/data/lessons";

export default function FlashcardsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Flashcards"
        title="Review your saved words"
        description="Listen to the German word, say it out loud, reveal the English meaning, then rate how soon it should return."
      />
      <Flashcard words={savedWords.slice(0, 12)} />
    </div>
  );
}
