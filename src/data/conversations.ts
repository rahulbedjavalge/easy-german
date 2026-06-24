export type ConversationLevel = "A1" | "A2" | "B1" | "B2";

export type ConversationTurn = {
  id: string;
  speaker: string;
  role: "Host" | "Guest" | "Learner" | "Native speaker" | "Officer" | "Manager";
  german: string;
  english: string;
  note: string;
};

export type ConversationQuestion = {
  id: string;
  question: string;
  bestAnswer: string;
  why: string;
};

export type ConversationEpisode = {
  id: string;
  title: string;
  level: ConversationLevel;
  scenario: string;
  minutes: number;
  goal: string;
  setup: string;
  turns: ConversationTurn[];
  questions: ConversationQuestion[];
  usefulPhrases: string[];
};

export const conversationEpisodes: ConversationEpisode[] = [
  {
    id: "podcast-buergeramt-checkin",
    title: "Podcast Q&A: Checking in at the Bürgeramt",
    level: "A1",
    scenario: "Visa",
    minutes: 6,
    goal: "Understand a simple office check-in and answer the first questions confidently.",
    setup: "A host explains the situation, then a learner practices with an office employee.",
    turns: [
      {
        id: "buergeramt-1",
        speaker: "Host",
        role: "Host",
        german: "Heute üben wir den ersten Satz am Schalter.",
        english: "Today we practice the first sentence at the counter.",
        note: "This frames the situation like a short podcast intro."
      },
      {
        id: "buergeramt-2",
        speaker: "Learner",
        role: "Learner",
        german: "Guten Morgen, ich habe einen Termin um neun Uhr.",
        english: "Good morning, I have an appointment at nine o'clock.",
        note: "Start with greeting plus appointment time."
      },
      {
        id: "buergeramt-3",
        speaker: "Officer",
        role: "Officer",
        german: "Wie ist Ihr Name, bitte?",
        english: "What is your name, please?",
        note: "Formal Ihr shows polite office language."
      },
      {
        id: "buergeramt-4",
        speaker: "Learner",
        role: "Learner",
        german: "Mein Name ist Samir Khan.",
        english: "My name is Samir Khan.",
        note: "A complete answer is easiest under pressure."
      },
      {
        id: "buergeramt-5",
        speaker: "Officer",
        role: "Officer",
        german: "Bitte nehmen Sie im Wartebereich Platz.",
        english: "Please take a seat in the waiting area.",
        note: "Platz nehmen means to take a seat."
      }
    ],
    questions: [
      {
        id: "buergeramt-q1",
        question: "What should you say first when you arrive?",
        bestAnswer: "Guten Morgen, ich habe einen Termin um neun Uhr.",
        why: "It gives the office the two things they need first: greeting and appointment time."
      },
      {
        id: "buergeramt-q2",
        question: "What does Wartebereich mean?",
        bestAnswer: "Waiting area.",
        why: "You hear this often in offices, clinics, and service centers."
      }
    ],
    usefulPhrases: ["Ich habe einen Termin.", "Wie ist Ihr Name?", "Bitte nehmen Sie Platz."]
  },
  {
    id: "podcast-apartment-viewing",
    title: "Podcast Q&A: Apartment viewing questions",
    level: "A2",
    scenario: "Apartment",
    minutes: 8,
    goal: "Ask about rent, documents, and move-in dates without freezing.",
    setup: "A host asks what to say during a flat viewing, then a short roleplay answers it.",
    turns: [
      {
        id: "apartment-1",
        speaker: "Host",
        role: "Host",
        german: "Welche Frage ist bei einer Besichtigung besonders wichtig?",
        english: "Which question is especially important at a viewing?",
        note: "The host turns the scenario into a practical question."
      },
      {
        id: "apartment-2",
        speaker: "Learner",
        role: "Learner",
        german: "Wie hoch ist die Warmmiete?",
        english: "How high is the rent including utilities?",
        note: "Warmmiete is usually more useful than only Kaltmiete."
      },
      {
        id: "apartment-3",
        speaker: "Native speaker",
        role: "Native speaker",
        german: "Die Warmmiete beträgt neunhundert achtzig Euro.",
        english: "The rent including utilities is 980 euros.",
        note: "beträgt is a formal way to state an amount."
      },
      {
        id: "apartment-4",
        speaker: "Learner",
        role: "Learner",
        german: "Welche Unterlagen brauchen Sie von mir?",
        english: "Which documents do you need from me?",
        note: "This question is direct and useful in Germany's rental market."
      },
      {
        id: "apartment-5",
        speaker: "Native speaker",
        role: "Native speaker",
        german: "Bitte schicken Sie mir Ihre Schufa und die letzten Gehaltsabrechnungen.",
        english: "Please send me your credit report and the last payslips.",
        note: "Document names are high-value housing vocabulary."
      }
    ],
    questions: [
      {
        id: "apartment-q1",
        question: "Which rent question should you learn first?",
        bestAnswer: "Wie hoch ist die Warmmiete?",
        why: "Warmmiete gives the more realistic monthly cost."
      },
      {
        id: "apartment-q2",
        question: "How do you ask which documents are needed?",
        bestAnswer: "Welche Unterlagen brauchen Sie von mir?",
        why: "It is polite, clear, and gets you the checklist."
      }
    ],
    usefulPhrases: ["Wie hoch ist die Warmmiete?", "Welche Unterlagen brauchen Sie?", "Ab wann ist die Wohnung frei?"]
  },
  {
    id: "podcast-job-interview",
    title: "Podcast Q&A: Job interview warm-up",
    level: "B1",
    scenario: "Job",
    minutes: 9,
    goal: "Answer common interview questions with simple, confident German.",
    setup: "A manager asks short interview questions and the learner answers with practical phrases.",
    turns: [
      {
        id: "job-1",
        speaker: "Manager",
        role: "Manager",
        german: "Erzählen Sie bitte kurz etwas über sich.",
        english: "Please briefly tell me something about yourself.",
        note: "This is a very common interview opener."
      },
      {
        id: "job-2",
        speaker: "Learner",
        role: "Learner",
        german: "Ich habe zwei Jahre Erfahrung im Kundenservice.",
        english: "I have two years of experience in customer service.",
        note: "Use Erfahrung in plus the work area."
      },
      {
        id: "job-3",
        speaker: "Manager",
        role: "Manager",
        german: "Warum möchten Sie bei uns arbeiten?",
        english: "Why would you like to work with us?",
        note: "Warum möchten Sie... asks for motivation."
      },
      {
        id: "job-4",
        speaker: "Learner",
        role: "Learner",
        german: "Ich möchte mich weiterentwickeln und gern im Team arbeiten.",
        english: "I would like to develop further and enjoy working in a team.",
        note: "weiterentwickeln is useful professional vocabulary."
      },
      {
        id: "job-5",
        speaker: "Manager",
        role: "Manager",
        german: "Ab wann könnten Sie anfangen?",
        english: "When could you start?",
        note: "ab wann means from what date."
      }
    ],
    questions: [
      {
        id: "job-q1",
        question: "What can you say about experience?",
        bestAnswer: "Ich habe zwei Jahre Erfahrung im Kundenservice.",
        why: "This is specific, short, and interview-ready."
      },
      {
        id: "job-q2",
        question: "What does ab wann mean?",
        bestAnswer: "From when or starting when.",
        why: "It is common when discussing start dates."
      }
    ],
    usefulPhrases: ["Erzählen Sie bitte kurz etwas über sich.", "Ich habe Erfahrung in...", "Ab wann könnten Sie anfangen?"]
  },
  {
    id: "podcast-health-insurance-call",
    title: "Podcast Q&A: Health insurance phone call",
    level: "B1",
    scenario: "Daily life",
    minutes: 8,
    goal: "Handle a phone call about a card or missing document.",
    setup: "A phone-call style conversation trains listening without visual cues.",
    turns: [
      {
        id: "insurance-1",
        speaker: "Native speaker",
        role: "Native speaker",
        german: "Krankenkasse Müller, guten Tag. Wie kann ich Ihnen helfen?",
        english: "Müller health insurance, hello. How can I help you?",
        note: "Phone calls often start fast, so learn the opening as one chunk."
      },
      {
        id: "insurance-2",
        speaker: "Learner",
        role: "Learner",
        german: "Guten Tag, ich brauche eine neue Gesundheitskarte.",
        english: "Hello, I need a new health insurance card.",
        note: "State the reason for the call immediately."
      },
      {
        id: "insurance-3",
        speaker: "Native speaker",
        role: "Native speaker",
        german: "Können Sie mir bitte Ihre Versicherungsnummer nennen?",
        english: "Could you please tell me your insurance number?",
        note: "nennen means to state or give information."
      },
      {
        id: "insurance-4",
        speaker: "Learner",
        role: "Learner",
        german: "Ja, einen Moment bitte. Die Nummer ist eins zwei drei vier.",
        english: "Yes, one moment please. The number is one two three four.",
        note: "Einen Moment bitte buys you time."
      }
    ],
    questions: [
      {
        id: "insurance-q1",
        question: "What phrase gives you time on the phone?",
        bestAnswer: "Einen Moment bitte.",
        why: "It is short, polite, and useful when searching for a number or document."
      },
      {
        id: "insurance-q2",
        question: "What does Versicherungsnummer mean?",
        bestAnswer: "Insurance number.",
        why: "This is one of the most common phone verification words."
      }
    ],
    usefulPhrases: ["Wie kann ich Ihnen helfen?", "Einen Moment bitte.", "Können Sie mir Ihre Nummer nennen?"]
  }
];
