import { PageHeader } from "@/components/PageHeader";
import { VocabularyWord } from "@/components/VocabularyWord";
import { savedWords } from "@/data/lessons";

export default function VocabularyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Vocabulary"
        title="Saved words"
        description="Review German words with pronunciation, English meanings, example sentences, source lessons, and review status."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {savedWords.map((word) => (
          <VocabularyWord key={`${word.lessonTitle}-${word.word}`} {...word} />
        ))}
      </div>
    </div>
  );
}
