import { PageHeader } from "@/components/PageHeader";
import { TutorChatMock } from "@/components/TutorChatMock";

export default function TutorPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="AI Tutor"
        title="Practice with a tutor-style chat"
        description="This is a mock chat for now, ready for an AI API later when you want corrections, grammar explanations, and realistic roleplay."
      />
      <TutorChatMock />
    </div>
  );
}
