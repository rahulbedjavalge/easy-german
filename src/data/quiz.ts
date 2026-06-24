import { lessons, type QuizQuestion } from "@/data/lessons";

export const listeningQuizQuestions: QuizQuestion[] = [
  {
    id: "listen-buergeramt-termin",
    type: "listening-choice",
    prompt: "Listen and choose the meaning.",
    audioText: "Ich habe einen Termin um neun Uhr.",
    options: ["I have an appointment at nine o'clock.", "I buy bread at nine o'clock.", "I live in Hamburg."],
    answer: "I have an appointment at nine o'clock.",
    explanation: "Termin means appointment, and um neun Uhr means at nine o'clock."
  },
  {
    id: "dictation-bakery",
    type: "dictation",
    prompt: "Listen and type the German sentence.",
    audioText: "Zwei Brötchen, bitte.",
    answer: "Zwei Brötchen, bitte.",
    acceptedAnswers: ["Zwei Broetchen bitte", "Zwei Brötchen bitte"],
    explanation: "This is the short, natural bakery order pattern: quantity, item, bitte."
  },
  {
    id: "listen-heating",
    type: "listening-choice",
    prompt: "Listen and choose the problem.",
    audioText: "Die Heizung funktioniert nicht.",
    options: ["The heating is not working.", "The train is departing.", "The receipt is missing."],
    answer: "The heating is not working.",
    explanation: "funktioniert nicht is the practical phrase for something that does not work."
  },
  {
    id: "dictation-interview",
    type: "dictation",
    prompt: "Listen and type the German phrase.",
    audioText: "Ich bin zuverlässig.",
    answer: "Ich bin zuverlässig.",
    acceptedAnswers: ["Ich bin zuverlaessig"],
    explanation: "zuverlässig means reliable, a useful interview adjective."
  }
];

export const mixedQuizQuestions = [...listeningQuizQuestions, ...lessons.flatMap((lesson) => lesson.quiz)];
