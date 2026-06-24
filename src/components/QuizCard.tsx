"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, RotateCcw, Trophy, XCircle } from "lucide-react";
import { AudioButton } from "@/components/AudioButton";
import type { QuizQuestion } from "@/data/lessons";

function normalizeAnswer(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[?.!]/g, "")
    .replaceAll("ä", "ae")
    .replaceAll("ö", "oe")
    .replaceAll("ü", "ue")
    .replaceAll("ß", "ss");
}

function isCorrect(question: QuizQuestion, answer: string | undefined) {
  if (!answer) return false;
  const acceptedAnswers = [question.answer, ...(question.acceptedAnswers ?? [])].map(normalizeAnswer);
  return acceptedAnswers.includes(normalizeAnswer(answer));
}

export function QuizCard({ questions }: { questions: QuizQuestion[] }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const answeredCount = questions.filter((question) => answers[question.id]?.trim()).length;
  const allAnswered = answeredCount === questions.length;
  const score = useMemo(
    () => questions.reduce((total, question) => (isCorrect(question, answers[question.id]) ? total + 1 : total), 0),
    [answers, questions]
  );
  const accuracy = Math.round((score / questions.length) * 100);
  const earnedXp = Math.round((score / questions.length) * 120);

  function updateAnswer(questionId: string, value: string) {
    if (submitted) return;
    setAnswers((current) => ({ ...current, [questionId]: value }));
  }

  function resetQuiz() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-brand-100 bg-brand-50 p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-brand-900">Quiz progress</p>
            <p className="mt-1 text-2xl font-bold text-brand-700">
              {submitted ? `${score}/${questions.length}` : `${answeredCount}/${questions.length} answered`}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {submitted ? (
              <button
                onClick={resetQuiz}
                className="inline-flex items-center gap-2 rounded-lg border border-brand-200 bg-white px-4 py-3 text-sm font-bold text-brand-700"
              >
                <RotateCcw size={16} />
                Try again
              </button>
            ) : (
              <button
                onClick={() => setSubmitted(true)}
                disabled={!allAnswered}
                className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                <Trophy size={16} />
                Finish quiz
              </button>
            )}
          </div>
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-white">
          <div
            className="h-full rounded-full bg-brand-600 transition-all"
            style={{ width: submitted ? `${accuracy}%` : `${(answeredCount / questions.length) * 100}%` }}
          />
        </div>
        <p className="mt-3 text-sm text-brand-900">
          {submitted
            ? `Final score: ${accuracy}% | ${earnedXp} XP earned`
            : "Answer every question first. Your score and explanations appear at the end."}
        </p>
      </div>

      {submitted ? (
        <div className="rounded-lg border border-slate-100 bg-white p-5 shadow-soft">
          <p className="text-sm font-bold uppercase tracking-wide text-brand-700">Result</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-950">
            {accuracy >= 85 ? "Scenario mastered" : accuracy >= 60 ? "Good progress" : "Review and retry"}
          </h2>
          <p className="mt-2 leading-7 text-slate-600">
            You earned {earnedXp} XP. Review the explanations below, then try again when you want to raise your mastery score.
          </p>
        </div>
      ) : null}

      {questions.map((question, index) => {
        const userAnswer = answers[question.id] ?? "";
        const correct = isCorrect(question, userAnswer);
        const hasOptions = Boolean(question.options?.length);

        return (
          <div key={question.id} className="rounded-lg border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                  Question {index + 1} | {question.type.replace("-", " ")}
                </p>
                <p className="mt-2 font-semibold text-slate-950">{question.prompt}</p>
              </div>
              {submitted ? (
                correct ? (
                  <CheckCircle2 className="mt-1 shrink-0 text-brand-600" size={22} />
                ) : (
                  <XCircle className="mt-1 shrink-0 text-rose-500" size={22} />
                )
              ) : null}
            </div>

            {question.audioText ? (
              <div className="mt-4 flex flex-wrap gap-2 rounded-lg bg-slate-50 p-3">
                <AudioButton text={question.audioText} label="Play German" rate={1.08} />
                <AudioButton text={question.audioText} label="Slow" rate={0.78} />
              </div>
            ) : null}

            {hasOptions ? (
              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                {question.options?.map((option) => {
                  const isSelected = userAnswer === option;
                  const isAnswer = option === question.answer;
                  const resultStyle = submitted
                    ? isAnswer
                      ? "border-brand-500 bg-brand-50 text-brand-800"
                      : isSelected
                        ? "border-rose-300 bg-rose-50 text-rose-700"
                        : "border-slate-200 text-slate-500"
                    : isSelected
                      ? "border-brand-500 bg-brand-50 text-brand-800"
                      : "border-slate-200 text-slate-700 hover:border-brand-300 hover:bg-brand-50";

                  return (
                    <button
                      key={option}
                      onClick={() => updateAnswer(question.id, option)}
                      disabled={submitted}
                      className={`rounded-lg border px-4 py-3 text-left text-sm font-medium transition ${resultStyle}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            ) : (
              <input
                value={userAnswer}
                onChange={(event) => updateAnswer(question.id, event.target.value)}
                disabled={submitted}
                placeholder={question.type === "translation" ? "Type the German translation" : "Type your answer"}
                className="mt-4 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100 disabled:bg-slate-50 disabled:text-slate-500"
              />
            )}

            {submitted ? (
              <div className="mt-4 rounded-lg bg-slate-50 p-4">
                <p className="text-sm font-bold text-slate-950">Correct answer: {question.answer}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{question.explanation}</p>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
