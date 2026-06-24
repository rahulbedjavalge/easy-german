export type LessonLevel = "A1" | "A2" | "B1" | "B2";
export type LessonCategory =
  | "Daily life"
  | "Job"
  | "Apartment"
  | "Visa"
  | "Travel"
  | "German culture";

export type VocabularyItem = {
  word: string;
  meaning: string;
  example: string;
  status: "New" | "Learning" | "Review" | "Mastered";
};

export type WordTranslation = {
  german: string;
  english: string;
  note?: string;
};

export type LessonSentence = {
  id: string;
  german: string;
  english: string;
  explanation: string;
  wordTranslations: WordTranslation[];
};

export type QuizQuestion = {
  id: string;
  type: "multiple-choice" | "fill-blank" | "translation" | "best-reply" | "listening-choice" | "dictation";
  prompt: string;
  audioText?: string;
  options?: string[];
  answer: string;
  acceptedAnswers?: string[];
  explanation: string;
};

export type LessonReward = {
  xp: number;
  badge: string;
  practiceCredit: string;
};

export type Lesson = {
  id: string;
  title: string;
  level: LessonLevel;
  category: LessonCategory;
  description: string;
  scenarioWhy: string;
  cultureNote: string;
  minutes: number;
  xp: number;
  difficulty: "Easy" | "Medium" | "Challenging";
  germanText: string[];
  englishTranslation: string[];
  sentences: LessonSentence[];
  vocabulary: VocabularyItem[];
  grammarNote: string;
  reward: LessonReward;
  quiz: QuizQuestion[];
};

export type DailyPracticeStep = {
  title: string;
  detail: string;
};

type LessonInput = Omit<Lesson, "germanText" | "englishTranslation">;

function createLesson(lesson: LessonInput): Lesson {
  return {
    ...lesson,
    germanText: lesson.sentences.map((sentence) => sentence.german),
    englishTranslation: lesson.sentences.map((sentence) => sentence.english)
  };
}

export const lessons: Lesson[] = [
  createLesson({
    id: "a1-buergeramt",
    title: "At the Bürgeramt",
    level: "A1",
    category: "Visa",
    description: "Check in for an appointment, give your address, and ask for help politely.",
    scenarioWhy: "You use this language when registering your address, asking where to wait, and speaking formally with city office staff.",
    cultureNote: "At German offices, short formal sentences are normal. Use Sie, bring documents, and say what you need clearly.",
    minutes: 9,
    xp: 60,
    difficulty: "Easy",
    sentences: [
      {
        id: "a1-buergeramt-1",
        german: "Guten Morgen. Ich habe einen Termin um neun Uhr.",
        english: "Good morning. I have an appointment at nine o'clock.",
        explanation: "Start with a greeting, then give the appointment time. This is the safest first sentence at a reception desk.",
        wordTranslations: [
          { german: "Guten Morgen", english: "Good morning" },
          { german: "ich habe", english: "I have" },
          { german: "einen Termin", english: "an appointment" },
          { german: "um neun Uhr", english: "at nine o'clock" }
        ]
      },
      {
        id: "a1-buergeramt-2",
        german: "Ich wohne jetzt in Berlin und möchte meine Adresse anmelden.",
        english: "I now live in Berlin and would like to register my address.",
        explanation: "This explains your purpose. möchte is polite and useful when you need a service.",
        wordTranslations: [
          { german: "ich wohne", english: "I live" },
          { german: "jetzt", english: "now" },
          { german: "möchte", english: "would like" },
          { german: "meine Adresse", english: "my address" },
          { german: "anmelden", english: "to register" }
        ]
      },
      {
        id: "a1-buergeramt-3",
        german: "Die Mitarbeiterin sagt: Bitte geben Sie mir Ihren Ausweis und die Wohnungsgeberbestätigung.",
        english: "The employee says: Please give me your ID and the landlord confirmation.",
        explanation: "Offices often ask for documents with Bitte geben Sie mir... Learn the document names so you can react quickly.",
        wordTranslations: [
          { german: "die Mitarbeiterin", english: "the employee" },
          { german: "geben Sie mir", english: "give me" },
          { german: "Ihren Ausweis", english: "your ID" },
          { german: "Wohnungsgeberbestätigung", english: "landlord confirmation" }
        ]
      }
    ],
    vocabulary: [
      { word: "der Termin", meaning: "appointment", example: "Ich habe morgen einen Termin.", status: "Learning" },
      { word: "anmelden", meaning: "to register", example: "Ich möchte meine Adresse anmelden.", status: "New" },
      { word: "der Ausweis", meaning: "ID card", example: "Bitte zeigen Sie Ihren Ausweis.", status: "Review" }
    ],
    grammarNote: "Use formal Sie at offices: Geben Sie mir bitte... is polite and expected in official situations.",
    reward: { xp: 60, badge: "Bürgeramt Starter", practiceCredit: "Counts for today if completed" },
    quiz: [
      { id: "q-a1-buergeramt-1", type: "multiple-choice", prompt: "What does der Termin mean?", options: ["appointment", "address", "office"], answer: "appointment", explanation: "der Termin is an appointment, especially with offices, doctors, or services." },
      { id: "q-a1-buergeramt-2", type: "fill-blank", prompt: "Ich möchte meine Adresse ____.", answer: "anmelden", explanation: "anmelden is the verb for registering your address." },
      { id: "q-a1-buergeramt-3", type: "best-reply", prompt: "You arrive at the Bürgeramt. What is the best first sentence?", options: ["Ich habe einen Termin.", "Ich bin müde.", "Ich kaufe Brot."], answer: "Ich habe einen Termin.", explanation: "The office needs to know you have an appointment before anything else." },
      { id: "q-a1-buergeramt-4", type: "translation", prompt: "Translate: I would like to register my address.", answer: "Ich möchte meine Adresse anmelden.", acceptedAnswers: ["Ich moechte meine Adresse anmelden", "Ich möchte meine Adresse anmelden"], explanation: "möchte keeps the request polite; anmelden is placed at the end." }
    ]
  }),
  createLesson({
    id: "a1-buying-bread",
    title: "Buying bread",
    level: "A1",
    category: "Daily life",
    description: "Order at a bakery and understand simple prices.",
    scenarioWhy: "Bakery language helps you practice everyday ordering, quantities, please, and quick follow-up questions.",
    cultureNote: "Many bakeries move quickly. A short order plus bitte is completely normal and friendly.",
    minutes: 7,
    xp: 45,
    difficulty: "Easy",
    sentences: [
      {
        id: "a1-bread-1",
        german: "Ich gehe am Samstag zum Bäcker.",
        english: "I go to the bakery on Saturday.",
        explanation: "zum Bäcker means to the bakery or baker. It is a very common everyday destination phrase.",
        wordTranslations: [
          { german: "ich gehe", english: "I go" },
          { german: "am Samstag", english: "on Saturday" },
          { german: "zum Bäcker", english: "to the bakery" }
        ]
      },
      {
        id: "a1-bread-2",
        german: "Ich sage: Ein Roggenbrot und zwei Brötchen, bitte.",
        english: "I say: One rye bread and two rolls, please.",
        explanation: "You can order with the item plus bitte. You do not need a full sentence every time.",
        wordTranslations: [
          { german: "ich sage", english: "I say" },
          { german: "ein Roggenbrot", english: "one rye bread" },
          { german: "zwei Brötchen", english: "two rolls" },
          { german: "bitte", english: "please" }
        ]
      },
      {
        id: "a1-bread-3",
        german: "Die Verkäuferin fragt: Sonst noch etwas?",
        english: "The salesperson asks: Anything else?",
        explanation: "This question appears in bakeries, cafés, and shops. A simple Nein, danke is enough.",
        wordTranslations: [
          { german: "die Verkäuferin", english: "the salesperson" },
          { german: "fragt", english: "asks" },
          { german: "sonst", english: "else" },
          { german: "noch etwas", english: "something more" }
        ]
      }
    ],
    vocabulary: [
      { word: "das Brötchen", meaning: "bread roll", example: "Ich nehme zwei Brötchen.", status: "Mastered" },
      { word: "sonst", meaning: "else", example: "Sonst noch etwas?", status: "Learning" },
      { word: "nehmen", meaning: "to take", example: "Ich nehme ein Brot.", status: "Review" }
    ],
    grammarNote: "Use accusative after ich nehme: einen Kaffee, ein Brot, zwei Brötchen.",
    reward: { xp: 45, badge: "Bakery Basic", practiceCredit: "Counts for today if completed" },
    quiz: [
      { id: "q-a1-bread-1", type: "multiple-choice", prompt: "What do you say to order politely?", options: ["Bitte", "Tschüss", "Morgen"], answer: "Bitte", explanation: "Bitte turns a short order into a polite request." },
      { id: "q-a1-bread-2", type: "fill-blank", prompt: "Ich ____ zwei Brötchen.", answer: "nehme", explanation: "Ich nehme... means I will take..." },
      { id: "q-a1-bread-3", type: "best-reply", prompt: "The salesperson says: Sonst noch etwas? What can you answer?", options: ["Nein, danke.", "Ich bin krank.", "Wo ist Berlin?"], answer: "Nein, danke.", explanation: "Nein, danke politely ends the order." },
      { id: "q-a1-bread-4", type: "translation", prompt: "Translate: two bread rolls, please", answer: "zwei Brötchen, bitte", acceptedAnswers: ["zwei Broetchen bitte", "zwei Brötchen bitte"], explanation: "Quantity + item + bitte is enough for a quick shop order." }
    ]
  }),
  createLesson({
    id: "a1-doctor-appointment",
    title: "Doctor appointment",
    level: "A1",
    category: "Daily life",
    description: "Say what hurts and ask for an appointment at a clinic.",
    scenarioWhy: "Health situations are stressful, so short prepared sentences help you get help faster.",
    cultureNote: "Many practices ask whether it is urgent and whether you already have insurance details.",
    minutes: 8,
    xp: 55,
    difficulty: "Easy",
    sentences: [
      {
        id: "a1-doctor-1",
        german: "Guten Tag, ich brauche einen Termin beim Arzt.",
        english: "Hello, I need an appointment with the doctor.",
        explanation: "brauche is direct but normal when asking for medical help.",
        wordTranslations: [
          { german: "Guten Tag", english: "hello" },
          { german: "ich brauche", english: "I need" },
          { german: "einen Termin", english: "an appointment" },
          { german: "beim Arzt", english: "with the doctor" }
        ]
      },
      {
        id: "a1-doctor-2",
        german: "Ich habe Kopfschmerzen und Fieber.",
        english: "I have a headache and fever.",
        explanation: "Ich habe... works for many symptoms: Schmerzen, Fieber, Husten.",
        wordTranslations: [
          { german: "ich habe", english: "I have" },
          { german: "Kopfschmerzen", english: "headache" },
          { german: "und", english: "and" },
          { german: "Fieber", english: "fever" }
        ]
      },
      {
        id: "a1-doctor-3",
        german: "Die Praxis fragt: Haben Sie Ihre Gesundheitskarte dabei?",
        english: "The practice asks: Do you have your health insurance card with you?",
        explanation: "dabei means with you. You hear it often when someone asks if you brought a document or card.",
        wordTranslations: [
          { german: "die Praxis", english: "the doctor's office" },
          { german: "haben Sie", english: "do you have" },
          { german: "Gesundheitskarte", english: "health card" },
          { german: "dabei", english: "with you" }
        ]
      }
    ],
    vocabulary: [
      { word: "die Praxis", meaning: "doctor's office", example: "Die Praxis öffnet um acht Uhr.", status: "New" },
      { word: "Kopfschmerzen", meaning: "headache", example: "Ich habe Kopfschmerzen.", status: "Learning" },
      { word: "dabei", meaning: "with you", example: "Ich habe die Karte dabei.", status: "New" }
    ],
    grammarNote: "Use Ich habe... for many symptoms: Ich habe Fieber, Husten, Kopfschmerzen.",
    reward: { xp: 55, badge: "Health Helper", practiceCredit: "Counts for today if completed" },
    quiz: [
      { id: "q-a1-doctor-1", type: "multiple-choice", prompt: "What does die Praxis mean here?", options: ["doctor's office", "train station", "apartment"], answer: "doctor's office", explanation: "In this context, die Praxis means a doctor's practice or office." },
      { id: "q-a1-doctor-2", type: "fill-blank", prompt: "Ich habe ____ und Fieber.", answer: "Kopfschmerzen", explanation: "Kopfschmerzen means headache." },
      { id: "q-a1-doctor-3", type: "best-reply", prompt: "You need medical help. Which sentence fits?", options: ["Ich brauche einen Termin.", "Ich nehme ein Brot.", "Ich habe ein Zimmer."], answer: "Ich brauche einen Termin.", explanation: "This directly asks for an appointment." },
      { id: "q-a1-doctor-4", type: "translation", prompt: "Translate: I have fever.", answer: "Ich habe Fieber.", acceptedAnswers: ["Ich habe Fieber"], explanation: "German uses haben for fever: Ich habe Fieber." }
    ]
  }),
  createLesson({
    id: "a1-train-station-help",
    title: "Asking for help at the train station",
    level: "A1",
    category: "Travel",
    description: "Ask where a platform is and understand basic travel directions.",
    scenarioWhy: "Stations can be confusing. These phrases help you ask quickly without a long conversation.",
    cultureNote: "Gleis means platform or track. It appears on signs, tickets, and announcements.",
    minutes: 8,
    xp: 50,
    difficulty: "Easy",
    sentences: [
      {
        id: "a1-train-1",
        german: "Entschuldigung, wo ist Gleis sieben?",
        english: "Excuse me, where is platform seven?",
        explanation: "Entschuldigung is the standard way to politely interrupt someone for help.",
        wordTranslations: [
          { german: "Entschuldigung", english: "excuse me" },
          { german: "wo ist", english: "where is" },
          { german: "Gleis sieben", english: "platform seven" }
        ]
      },
      {
        id: "a1-train-2",
        german: "Der Zug nach Hamburg fährt in zehn Minuten ab.",
        english: "The train to Hamburg departs in ten minutes.",
        explanation: "abfahren is separable: Der Zug fährt ab.",
        wordTranslations: [
          { german: "der Zug", english: "the train" },
          { german: "nach Hamburg", english: "to Hamburg" },
          { german: "in zehn Minuten", english: "in ten minutes" },
          { german: "fährt ab", english: "departs" }
        ]
      },
      {
        id: "a1-train-3",
        german: "Ich frage: Ist dieser Platz frei?",
        english: "I ask: Is this seat free?",
        explanation: "Use frei for an available seat, table, appointment, or room.",
        wordTranslations: [
          { german: "ich frage", english: "I ask" },
          { german: "dieser Platz", english: "this seat" },
          { german: "frei", english: "free/available" }
        ]
      }
    ],
    vocabulary: [
      { word: "das Gleis", meaning: "platform/track", example: "Der Zug fährt von Gleis sieben.", status: "New" },
      { word: "abfahren", meaning: "to depart", example: "Der Zug fährt um acht Uhr ab.", status: "Learning" },
      { word: "frei", meaning: "free/available", example: "Ist dieser Platz frei?", status: "Review" }
    ],
    grammarNote: "Separable verbs split in simple sentences: abfahren becomes Der Zug fährt ab.",
    reward: { xp: 50, badge: "Station Ready", practiceCredit: "Counts for today if completed" },
    quiz: [
      { id: "q-a1-train-1", type: "multiple-choice", prompt: "What is das Gleis?", options: ["platform", "ticket", "bag"], answer: "platform", explanation: "das Gleis is the platform or track for a train." },
      { id: "q-a1-train-2", type: "fill-blank", prompt: "Der Zug fährt in zehn Minuten ____.", answer: "ab", explanation: "abfahren splits: fährt ... ab." },
      { id: "q-a1-train-3", type: "best-reply", prompt: "You want to sit. What do you ask?", options: ["Ist dieser Platz frei?", "Ist dieser Termin frei?", "Ist dieses Brot frei?"], answer: "Ist dieser Platz frei?", explanation: "Platz is the word for seat/place in this train context." },
      { id: "q-a1-train-4", type: "translation", prompt: "Translate: Where is platform seven?", answer: "Wo ist Gleis sieben?", acceptedAnswers: ["Wo ist Gleis 7", "Wo ist Gleis sieben"], explanation: "Wo ist...? is the basic where-is question pattern." }
    ]
  }),
  createLesson({
    id: "a2-apartment-viewing",
    title: "Apartment viewing",
    level: "A2",
    category: "Apartment",
    description: "Ask about rent, documents, rooms, and moving dates.",
    scenarioWhy: "Apartment viewings move fast. You need rent, documents, and availability phrases ready.",
    cultureNote: "Warmmiete includes extra costs like heating and building fees; Kaltmiete does not.",
    minutes: 11,
    xp: 75,
    difficulty: "Medium",
    sentences: [
      {
        id: "a2-apartment-1",
        german: "Die Wohnung ist hell und hat zwei Zimmer.",
        english: "The apartment is bright and has two rooms.",
        explanation: "Viewings often start with simple descriptions: bright, quiet, small, central.",
        wordTranslations: [
          { german: "die Wohnung", english: "the apartment" },
          { german: "hell", english: "bright" },
          { german: "hat", english: "has" },
          { german: "zwei Zimmer", english: "two rooms" }
        ]
      },
      {
        id: "a2-apartment-2",
        german: "Ich frage: Wie hoch ist die Warmmiete?",
        english: "I ask: How high is the rent including utilities?",
        explanation: "Wie hoch ist...? is used for prices, rent, salary, and costs.",
        wordTranslations: [
          { german: "ich frage", english: "I ask" },
          { german: "wie hoch", english: "how high" },
          { german: "die Warmmiete", english: "rent with utilities" }
        ]
      },
      {
        id: "a2-apartment-3",
        german: "Der Vermieter möchte meine Schufa und die letzten Gehaltsabrechnungen sehen.",
        english: "The landlord wants to see my credit report and recent payslips.",
        explanation: "Document names matter in housing searches because landlords often request them immediately.",
        wordTranslations: [
          { german: "der Vermieter", english: "the landlord" },
          { german: "möchte", english: "would like" },
          { german: "meine Schufa", english: "my credit report" },
          { german: "Gehaltsabrechnungen", english: "payslips" },
          { german: "sehen", english: "to see" }
        ]
      }
    ],
    vocabulary: [
      { word: "die Warmmiete", meaning: "rent including utilities", example: "Die Warmmiete ist 980 Euro.", status: "Learning" },
      { word: "hell", meaning: "bright", example: "Das Zimmer ist sehr hell.", status: "New" },
      { word: "der Vermieter", meaning: "landlord", example: "Der Vermieter ruft morgen an.", status: "Review" }
    ],
    grammarNote: "Adjectives after sein are simple: Die Wohnung ist hell. Before nouns they change: eine helle Wohnung.",
    reward: { xp: 75, badge: "Apartment Hunter", practiceCredit: "Counts for today if completed" },
    quiz: [
      { id: "q-a2-apartment-1", type: "multiple-choice", prompt: "What is Warmmiete?", options: ["rent with utilities", "moving box", "shared kitchen"], answer: "rent with utilities", explanation: "Warmmiete includes additional costs; Kaltmiete is the base rent." },
      { id: "q-a2-apartment-2", type: "fill-blank", prompt: "Die Wohnung ist sehr ____.", answer: "hell", explanation: "hell means bright." },
      { id: "q-a2-apartment-3", type: "best-reply", prompt: "You want to ask the total rent. Which sentence fits?", options: ["Wie hoch ist die Warmmiete?", "Wie alt ist das Brot?", "Wo ist der Zug?"], answer: "Wie hoch ist die Warmmiete?", explanation: "Wie hoch ist...? is the natural cost question." },
      { id: "q-a2-apartment-4", type: "translation", prompt: "Translate: The apartment is bright.", answer: "Die Wohnung ist hell.", acceptedAnswers: ["Die Wohnung ist hell"], explanation: "After ist, the adjective stays simple: hell." }
    ]
  }),
  createLesson({
    id: "a2-restaurant-job",
    title: "First day at restaurant job",
    level: "A2",
    category: "Job",
    description: "Follow workplace instructions and ask for clarification.",
    scenarioWhy: "First-day language helps you avoid mistakes and show you are careful at work.",
    cultureNote: "Asking for repetition is normal and professional when instructions are important.",
    minutes: 10,
    xp: 70,
    difficulty: "Medium",
    sentences: [
      {
        id: "a2-restaurant-1",
        german: "Heute ist mein erster Tag im Restaurant.",
        english: "Today is my first day at the restaurant.",
        explanation: "This sets context and can explain why you need more guidance.",
        wordTranslations: [
          { german: "heute", english: "today" },
          { german: "mein erster Tag", english: "my first day" },
          { german: "im Restaurant", english: "at the restaurant" }
        ]
      },
      {
        id: "a2-restaurant-2",
        german: "Meine Chefin zeigt mir die Küche und den Dienstplan.",
        english: "My manager shows me the kitchen and the shift schedule.",
        explanation: "zeigt mir means shows me. It is useful at work, school, and offices.",
        wordTranslations: [
          { german: "meine Chefin", english: "my manager" },
          { german: "zeigt mir", english: "shows me" },
          { german: "die Küche", english: "the kitchen" },
          { german: "der Dienstplan", english: "the shift schedule" }
        ]
      },
      {
        id: "a2-restaurant-3",
        german: "Ich frage: Können Sie das bitte noch einmal erklären?",
        english: "I ask: Could you please explain that one more time?",
        explanation: "This is one of the most useful safe phrases when you are new in any German workplace.",
        wordTranslations: [
          { german: "können Sie", english: "could you" },
          { german: "das", english: "that" },
          { german: "bitte", english: "please" },
          { german: "noch einmal", english: "one more time" },
          { german: "erklären", english: "explain" }
        ]
      }
    ],
    vocabulary: [
      { word: "der Dienstplan", meaning: "shift schedule", example: "Der Dienstplan hängt an der Wand.", status: "New" },
      { word: "erklären", meaning: "to explain", example: "Kannst du das erklären?", status: "Learning" },
      { word: "die Chefin", meaning: "female boss", example: "Meine Chefin ist freundlich.", status: "Review" }
    ],
    grammarNote: "Können Sie...? is a polite modal verb phrase. The second verb goes to the end: Können Sie das erklären?",
    reward: { xp: 70, badge: "First Shift", practiceCredit: "Counts for today if completed" },
    quiz: [
      { id: "q-a2-restaurant-1", type: "multiple-choice", prompt: "Dienstplan means...", options: ["shift schedule", "menu", "invoice"], answer: "shift schedule", explanation: "A Dienstplan tells you when you work." },
      { id: "q-a2-restaurant-2", type: "fill-blank", prompt: "Können Sie das bitte ____?", answer: "erklären", explanation: "erklären means to explain." },
      { id: "q-a2-restaurant-3", type: "best-reply", prompt: "You did not understand an instruction. What do you say?", options: ["Können Sie das bitte noch einmal erklären?", "Ich habe ein Brot.", "Der Zug fährt ab."], answer: "Können Sie das bitte noch einmal erklären?", explanation: "This politely asks for a repeat and explanation." },
      { id: "q-a2-restaurant-4", type: "translation", prompt: "Translate: my first day", answer: "mein erster Tag", acceptedAnswers: ["mein erster Tag"], explanation: "erster is the adjective form before Tag." }
    ]
  }),
  createLesson({
    id: "a2-returning-item",
    title: "Returning an item at a shop",
    level: "A2",
    category: "Daily life",
    description: "Explain a problem, show a receipt, and ask for an exchange or refund.",
    scenarioWhy: "Return conversations are common and require polite but clear problem language.",
    cultureNote: "Receipts matter. Many stores ask for der Kassenbon before they discuss a refund.",
    minutes: 10,
    xp: 70,
    difficulty: "Medium",
    sentences: [
      {
        id: "a2-return-1",
        german: "Ich möchte diese Jacke zurückgeben.",
        english: "I would like to return this jacket.",
        explanation: "zurückgeben is the key verb for returning an item.",
        wordTranslations: [
          { german: "ich möchte", english: "I would like" },
          { german: "diese Jacke", english: "this jacket" },
          { german: "zurückgeben", english: "return" }
        ]
      },
      {
        id: "a2-return-2",
        german: "Sie ist leider zu klein und ich habe den Kassenbon dabei.",
        english: "Unfortunately it is too small, and I have the receipt with me.",
        explanation: "leider softens a complaint. dabei tells the shop you brought the receipt.",
        wordTranslations: [
          { german: "leider", english: "unfortunately" },
          { german: "zu klein", english: "too small" },
          { german: "der Kassenbon", english: "the receipt" },
          { german: "dabei", english: "with me" }
        ]
      },
      {
        id: "a2-return-3",
        german: "Die Verkäuferin fragt, ob ich lieber Geld zurück oder eine andere Größe möchte.",
        english: "The salesperson asks whether I would prefer money back or another size.",
        explanation: "ob introduces an indirect yes/no question, often used in polite service conversations.",
        wordTranslations: [
          { german: "fragt", english: "asks" },
          { german: "ob", english: "whether" },
          { german: "lieber", english: "rather/preferably" },
          { german: "Geld zurück", english: "money back" },
          { german: "eine andere Größe", english: "another size" }
        ]
      }
    ],
    vocabulary: [
      { word: "zurückgeben", meaning: "to return", example: "Ich möchte die Jacke zurückgeben.", status: "New" },
      { word: "der Kassenbon", meaning: "receipt", example: "Ich habe den Kassenbon dabei.", status: "Learning" },
      { word: "die Größe", meaning: "size", example: "Haben Sie eine andere Größe?", status: "New" }
    ],
    grammarNote: "zu before an adjective means too: zu klein, zu teuer, zu spät.",
    reward: { xp: 70, badge: "Shop Solver", practiceCredit: "Counts for today if completed" },
    quiz: [
      { id: "q-a2-return-1", type: "multiple-choice", prompt: "What does zurückgeben mean?", options: ["to return", "to buy", "to wait"], answer: "to return", explanation: "zurückgeben is the verb for returning something to a shop." },
      { id: "q-a2-return-2", type: "fill-blank", prompt: "Die Jacke ist ____ klein.", answer: "zu", explanation: "zu klein means too small." },
      { id: "q-a2-return-3", type: "best-reply", prompt: "You brought the receipt. What do you say?", options: ["Ich habe den Kassenbon dabei.", "Ich habe Fieber dabei.", "Ich habe den Zug dabei."], answer: "Ich habe den Kassenbon dabei.", explanation: "This tells the cashier you have the receipt with you." },
      { id: "q-a2-return-4", type: "translation", prompt: "Translate: I would like to return this jacket.", answer: "Ich möchte diese Jacke zurückgeben.", acceptedAnswers: ["Ich moechte diese Jacke zurueckgeben", "Ich möchte diese Jacke zurückgeben"], explanation: "The second verb zurückgeben moves to the end after möchte." }
    ]
  }),
  createLesson({
    id: "a2-heating-landlord",
    title: "Calling the landlord about heating",
    level: "A2",
    category: "Apartment",
    description: "Report a heating problem and ask when someone can repair it.",
    scenarioWhy: "Housing problems need clear German so you can describe the issue and request action.",
    cultureNote: "For apartment repairs, state the problem, since when it exists, and how you can be reached.",
    minutes: 11,
    xp: 75,
    difficulty: "Medium",
    sentences: [
      {
        id: "a2-heating-1",
        german: "Guten Tag, die Heizung in meinem Schlafzimmer funktioniert nicht.",
        english: "Hello, the heating in my bedroom is not working.",
        explanation: "funktioniert nicht is a practical phrase for broken devices, heating, internet, and machines.",
        wordTranslations: [
          { german: "die Heizung", english: "the heating" },
          { german: "in meinem Schlafzimmer", english: "in my bedroom" },
          { german: "funktioniert nicht", english: "does not work" }
        ]
      },
      {
        id: "a2-heating-2",
        german: "Das Problem besteht seit gestern Abend.",
        english: "The problem has existed since yesterday evening.",
        explanation: "seit tells how long something has been happening.",
        wordTranslations: [
          { german: "das Problem", english: "the problem" },
          { german: "besteht", english: "exists" },
          { german: "seit gestern Abend", english: "since yesterday evening" }
        ]
      },
      {
        id: "a2-heating-3",
        german: "Könnten Sie bitte einen Handwerker schicken?",
        english: "Could you please send a repair worker?",
        explanation: "Könnten Sie bitte...? is a polite but clear way to ask for action.",
        wordTranslations: [
          { german: "könnten Sie", english: "could you" },
          { german: "bitte", english: "please" },
          { german: "einen Handwerker", english: "a repair worker" },
          { german: "schicken", english: "send" }
        ]
      }
    ],
    vocabulary: [
      { word: "die Heizung", meaning: "heating", example: "Die Heizung funktioniert nicht.", status: "Learning" },
      { word: "seit", meaning: "since/for", example: "Das Problem besteht seit gestern.", status: "New" },
      { word: "der Handwerker", meaning: "repair worker", example: "Der Handwerker kommt morgen.", status: "Review" }
    ],
    grammarNote: "seit + time shows duration from the past until now: seit gestern, seit Montag, seit zwei Tagen.",
    reward: { xp: 75, badge: "Repair Reporter", practiceCredit: "Counts for today if completed" },
    quiz: [
      { id: "q-a2-heating-1", type: "multiple-choice", prompt: "What does die Heizung mean?", options: ["heating", "window", "lease"], answer: "heating", explanation: "die Heizung is the apartment heating system." },
      { id: "q-a2-heating-2", type: "fill-blank", prompt: "Das Problem besteht ____ gestern.", answer: "seit", explanation: "seit means since/for with ongoing situations." },
      { id: "q-a2-heating-3", type: "best-reply", prompt: "Your heating is broken. Which sentence fits?", options: ["Die Heizung funktioniert nicht.", "Das Brötchen funktioniert nicht.", "Der Termin ist Brot."], answer: "Die Heizung funktioniert nicht.", explanation: "funktioniert nicht is the useful broken-item phrase." },
      { id: "q-a2-heating-4", type: "translation", prompt: "Translate: Could you send a repair worker?", answer: "Könnten Sie einen Handwerker schicken?", acceptedAnswers: ["Koennten Sie einen Handwerker schicken", "Könnten Sie einen Handwerker schicken"], explanation: "Könnten Sie...? makes the request polite." }
    ]
  }),
  createLesson({
    id: "b1-job-interview",
    title: "Job interview",
    level: "B1",
    category: "Job",
    description: "Talk about experience, strengths, and availability.",
    scenarioWhy: "Interview language lets you describe yourself professionally without overcomplicating your German.",
    cultureNote: "German interviews often value clear examples, reliability, and realistic start dates.",
    minutes: 13,
    xp: 95,
    difficulty: "Medium",
    sentences: [
      {
        id: "b1-interview-1",
        german: "Im Vorstellungsgespräch erzähle ich von meiner letzten Stelle.",
        english: "In the interview I talk about my last position.",
        explanation: "von meiner letzten Stelle is a natural phrase for talking about previous work.",
        wordTranslations: [
          { german: "im Vorstellungsgespräch", english: "in the interview" },
          { german: "erzähle ich", english: "I talk/tell" },
          { german: "von meiner letzten Stelle", english: "about my last position" }
        ]
      },
      {
        id: "b1-interview-2",
        german: "Ich sage, dass ich gern im Team arbeite und zuverlässig bin.",
        english: "I say that I like working in a team and am reliable.",
        explanation: "dass sends the verb arbeite to the end of its clause.",
        wordTranslations: [
          { german: "ich sage", english: "I say" },
          { german: "dass", english: "that" },
          { german: "gern im Team", english: "gladly/in a team" },
          { german: "zuverlässig", english: "reliable" }
        ]
      },
      {
        id: "b1-interview-3",
        german: "Die Personalmanagerin fragt, ab wann ich anfangen könnte.",
        english: "The HR manager asks when I could start.",
        explanation: "ab wann asks from what date. könnte makes your answer sound polite and flexible.",
        wordTranslations: [
          { german: "die Personalmanagerin", english: "the HR manager" },
          { german: "fragt", english: "asks" },
          { german: "ab wann", english: "from when" },
          { german: "anfangen könnte", english: "could start" }
        ]
      }
    ],
    vocabulary: [
      { word: "zuverlässig", meaning: "reliable", example: "Ich bin pünktlich und zuverlässig.", status: "Learning" },
      { word: "die Stelle", meaning: "position/job", example: "Die Stelle klingt interessant.", status: "Review" },
      { word: "anfangen", meaning: "to start", example: "Ich kann im Juli anfangen.", status: "New" }
    ],
    grammarNote: "After dass, the conjugated verb moves to the end: Ich sage, dass ich gern im Team arbeite.",
    reward: { xp: 95, badge: "Interview Ready", practiceCredit: "Counts for today if completed" },
    quiz: [
      { id: "q-b1-interview-1", type: "multiple-choice", prompt: "zuverlässig means...", options: ["reliable", "creative", "available"], answer: "reliable", explanation: "zuverlässig describes someone dependable." },
      { id: "q-b1-interview-2", type: "fill-blank", prompt: "Ich sage, dass ich gern im Team ____.", answer: "arbeite", explanation: "In a dass-clause, the conjugated verb moves to the end." },
      { id: "q-b1-interview-3", type: "best-reply", prompt: "The interviewer asks when you can start. Which phrase helps?", options: ["Ich kann im Juli anfangen.", "Ich habe Kopfschmerzen.", "Die Warmmiete ist hell."], answer: "Ich kann im Juli anfangen.", explanation: "anfangen is the verb for starting a job." },
      { id: "q-b1-interview-4", type: "translation", prompt: "Translate: I am reliable.", answer: "Ich bin zuverlässig.", acceptedAnswers: ["Ich bin zuverlaessig", "Ich bin zuverlässig"], explanation: "Use sein with personality adjectives: Ich bin zuverlässig." }
    ]
  }),
  createLesson({
    id: "b1-health-insurance",
    title: "Calling health insurance",
    level: "B1",
    category: "Daily life",
    description: "Call your insurance provider and ask about documents.",
    scenarioWhy: "Insurance calls require document names, identity phrases, and clear reasons for calling.",
    cultureNote: "Keep your Versicherungsnummer ready. Many calls start with identity verification.",
    minutes: 12,
    xp: 90,
    difficulty: "Medium",
    sentences: [
      {
        id: "b1-insurance-1",
        german: "Ich rufe bei meiner Krankenkasse an, weil ich eine neue Karte brauche.",
        english: "I call my health insurance because I need a new card.",
        explanation: "bei meiner Krankenkasse anrufen means to call your insurance provider.",
        wordTranslations: [
          { german: "ich rufe an", english: "I call" },
          { german: "bei meiner Krankenkasse", english: "at my health insurance" },
          { german: "weil", english: "because" },
          { german: "eine neue Karte", english: "a new card" }
        ]
      },
      {
        id: "b1-insurance-2",
        german: "Der Mitarbeiter bittet mich, meine Versicherungsnummer zu nennen.",
        english: "The employee asks me to state my insurance number.",
        explanation: "jemanden bitten, etwas zu tun means to ask someone to do something.",
        wordTranslations: [
          { german: "der Mitarbeiter", english: "the employee" },
          { german: "bittet mich", english: "asks me" },
          { german: "Versicherungsnummer", english: "insurance number" },
          { german: "zu nennen", english: "to state/name" }
        ]
      },
      {
        id: "b1-insurance-3",
        german: "Er sagt, dass die Karte innerhalb von zwei Wochen per Post kommt.",
        english: "He says that the card will arrive by mail within two weeks.",
        explanation: "innerhalb von... gives a time window and is common in service calls.",
        wordTranslations: [
          { german: "er sagt", english: "he says" },
          { german: "innerhalb von zwei Wochen", english: "within two weeks" },
          { german: "per Post", english: "by mail" },
          { german: "kommt", english: "comes/arrives" }
        ]
      }
    ],
    vocabulary: [
      { word: "die Krankenkasse", meaning: "health insurance provider", example: "Meine Krankenkasse ist gesetzlich.", status: "Learning" },
      { word: "innerhalb", meaning: "within", example: "Die Karte kommt innerhalb einer Woche.", status: "New" },
      { word: "nennen", meaning: "to state/name", example: "Bitte nennen Sie Ihre Nummer.", status: "Review" }
    ],
    grammarNote: "Because weil introduces a subordinate clause, the conjugated verb moves to the end: weil ich eine Karte brauche.",
    reward: { xp: 90, badge: "Insurance Caller", practiceCredit: "Counts for today if completed" },
    quiz: [
      { id: "q-b1-insurance-1", type: "multiple-choice", prompt: "Krankenkasse means...", options: ["health insurance", "doctor's office", "pharmacy"], answer: "health insurance", explanation: "die Krankenkasse is the provider, not the doctor's office." },
      { id: "q-b1-insurance-2", type: "fill-blank", prompt: "Ich rufe an, weil ich Hilfe ____.", answer: "brauche", explanation: "In a weil-clause, brauche moves to the end." },
      { id: "q-b1-insurance-3", type: "best-reply", prompt: "The employee asks for your number. What do they say?", options: ["Bitte nennen Sie Ihre Versicherungsnummer.", "Bitte kaufen Sie Brot.", "Bitte fahren Sie ab."], answer: "Bitte nennen Sie Ihre Versicherungsnummer.", explanation: "nennen means to state or name information." },
      { id: "q-b1-insurance-4", type: "translation", prompt: "Translate: within two weeks", answer: "innerhalb von zwei Wochen", acceptedAnswers: ["innerhalb von zwei Wochen"], explanation: "innerhalb von gives a deadline window." }
    ]
  }),
  createLesson({
    id: "b1-work-lunch",
    title: "Talking to coworkers at lunch",
    level: "B1",
    category: "Job",
    description: "Join casual office conversation without sounding too formal.",
    scenarioWhy: "Small talk builds trust at work and helps you feel included in the team.",
    cultureNote: "Coworker small talk can be friendly but still a little reserved at first. Simple questions are enough.",
    minutes: 12,
    xp: 85,
    difficulty: "Medium",
    sentences: [
      {
        id: "b1-lunch-1",
        german: "In der Mittagspause setze ich mich zu meinen Kollegen.",
        english: "During the lunch break, I sit down with my coworkers.",
        explanation: "sich zu jemandem setzen means to sit with someone or join a group.",
        wordTranslations: [
          { german: "die Mittagspause", english: "the lunch break" },
          { german: "setze ich mich", english: "I sit down" },
          { german: "zu meinen Kollegen", english: "with my coworkers" }
        ]
      },
      {
        id: "b1-lunch-2",
        german: "Ich frage, ob jemand am Wochenende etwas Schönes geplant hat.",
        english: "I ask whether anyone has planned something nice for the weekend.",
        explanation: "This is friendly small talk that avoids topics that feel too private.",
        wordTranslations: [
          { german: "ich frage", english: "I ask" },
          { german: "ob jemand", english: "whether anyone" },
          { german: "am Wochenende", english: "on the weekend" },
          { german: "etwas Schönes", english: "something nice" },
          { german: "geplant hat", english: "has planned" }
        ]
      },
      {
        id: "b1-lunch-3",
        german: "Eine Kollegin erzählt, dass sie mit ihrer Familie wandern geht.",
        english: "A coworker says that she is going hiking with her family.",
        explanation: "erzählen, dass... is a common way to report what someone says.",
        wordTranslations: [
          { german: "eine Kollegin", english: "a female coworker" },
          { german: "erzählt", english: "tells/says" },
          { german: "mit ihrer Familie", english: "with her family" },
          { german: "wandern geht", english: "goes hiking" }
        ]
      }
    ],
    vocabulary: [
      { word: "die Mittagspause", meaning: "lunch break", example: "In der Mittagspause esse ich mit Kollegen.", status: "New" },
      { word: "geplant", meaning: "planned", example: "Hast du etwas geplant?", status: "Learning" },
      { word: "wandern", meaning: "to hike", example: "Wir gehen am Sonntag wandern.", status: "Review" }
    ],
    grammarNote: "Indirect questions with ob use verb-final order: ob jemand etwas geplant hat.",
    reward: { xp: 85, badge: "Team Talker", practiceCredit: "Counts for today if completed" },
    quiz: [
      { id: "q-b1-lunch-1", type: "multiple-choice", prompt: "What is die Mittagspause?", options: ["lunch break", "job interview", "receipt"], answer: "lunch break", explanation: "Mittag means noon; Pause is break." },
      { id: "q-b1-lunch-2", type: "fill-blank", prompt: "Hast du am Wochenende etwas Schönes ____?", answer: "geplant", explanation: "geplant is the past participle of planen." },
      { id: "q-b1-lunch-3", type: "best-reply", prompt: "Which question is good for coworker small talk?", options: ["Hast du am Wochenende etwas Schönes geplant?", "Wie hoch ist deine Warmmiete?", "Wo ist Ihre Versicherungsnummer?"], answer: "Hast du am Wochenende etwas Schönes geplant?", explanation: "Weekend plans are friendly and not too private." },
      { id: "q-b1-lunch-4", type: "translation", prompt: "Translate: lunch break", answer: "die Mittagspause", acceptedAnswers: ["Mittagspause", "die Mittagspause"], explanation: "die Mittagspause is the common workplace word." }
    ]
  }),
  createLesson({
    id: "b1-visa-extension",
    title: "Visa extension appointment",
    level: "B1",
    category: "Visa",
    description: "Explain that your visa will expire and ask which documents are missing.",
    scenarioWhy: "Visa appointments require exact dates, document vocabulary, and calm clarification questions.",
    cultureNote: "If a document is missing, ask which one and when you can submit it. Keep the answer written down.",
    minutes: 14,
    xp: 100,
    difficulty: "Challenging",
    sentences: [
      {
        id: "b1-visa-1",
        german: "Mein Aufenthaltstitel läuft Ende August ab.",
        english: "My residence permit expires at the end of August.",
        explanation: "ablaufen is used when documents, contracts, tickets, or permits expire.",
        wordTranslations: [
          { german: "mein Aufenthaltstitel", english: "my residence permit" },
          { german: "läuft ab", english: "expires" },
          { german: "Ende August", english: "at the end of August" }
        ]
      },
      {
        id: "b1-visa-2",
        german: "Ich habe alle Unterlagen hochgeladen, aber mir fehlt noch eine Bestätigung.",
        english: "I uploaded all documents, but I am still missing one confirmation.",
        explanation: "mir fehlt means I am missing. It is useful for documents and information.",
        wordTranslations: [
          { german: "alle Unterlagen", english: "all documents" },
          { german: "hochgeladen", english: "uploaded" },
          { german: "mir fehlt", english: "I am missing" },
          { german: "eine Bestätigung", english: "a confirmation" }
        ]
      },
      {
        id: "b1-visa-3",
        german: "Könnten Sie mir sagen, bis wann ich das Dokument nachreichen muss?",
        english: "Could you tell me by when I must submit the document later?",
        explanation: "nachreichen means to submit something later. It is very common in office emails and appointments.",
        wordTranslations: [
          { german: "könnten Sie mir sagen", english: "could you tell me" },
          { german: "bis wann", english: "by when" },
          { german: "das Dokument", english: "the document" },
          { german: "nachreichen muss", english: "must submit later" }
        ]
      }
    ],
    vocabulary: [
      { word: "der Aufenthaltstitel", meaning: "residence permit", example: "Mein Aufenthaltstitel läuft bald ab.", status: "Learning" },
      { word: "nachreichen", meaning: "to submit later", example: "Ich kann das Dokument morgen nachreichen.", status: "New" },
      { word: "die Bestätigung", meaning: "confirmation", example: "Mir fehlt eine Bestätigung.", status: "Review" }
    ],
    grammarNote: "bis wann asks for a deadline: Bis wann muss ich das Dokument nachreichen?",
    reward: { xp: 100, badge: "Visa Planner", practiceCredit: "Counts for today if completed" },
    quiz: [
      { id: "q-b1-visa-1", type: "multiple-choice", prompt: "What does läuft ab mean for a document?", options: ["expires", "starts", "arrives"], answer: "expires", explanation: "ablaufen means to expire for permits, documents, and contracts." },
      { id: "q-b1-visa-2", type: "fill-blank", prompt: "Mir ____ noch eine Bestätigung.", answer: "fehlt", explanation: "mir fehlt means I am missing something." },
      { id: "q-b1-visa-3", type: "best-reply", prompt: "You need a deadline. What do you ask?", options: ["Bis wann muss ich das Dokument nachreichen?", "Wie viel kostet das Brötchen?", "Ist dieser Platz frei?"], answer: "Bis wann muss ich das Dokument nachreichen?", explanation: "bis wann asks by when something must happen." },
      { id: "q-b1-visa-4", type: "translation", prompt: "Translate: residence permit", answer: "der Aufenthaltstitel", acceptedAnswers: ["Aufenthaltstitel", "der Aufenthaltstitel"], explanation: "der Aufenthaltstitel is the formal word for residence permit." }
    ]
  }),
  createLesson({
    id: "b2-startup-networking",
    title: "Startup networking event",
    level: "B2",
    category: "German culture",
    description: "Pitch an idea, network professionally, and follow up.",
    scenarioWhy: "Networking German helps you introduce projects, ask smart questions, and follow up without sounding stiff.",
    cultureNote: "A concise pitch plus a concrete follow-up is often more effective than a long explanation.",
    minutes: 16,
    xp: 120,
    difficulty: "Challenging",
    sentences: [
      {
        id: "b2-network-1",
        german: "Beim Networking-Event stelle ich mein Projekt in zwei Minuten vor.",
        english: "At the networking event I present my project in two minutes.",
        explanation: "vorstellen is separable: ich stelle mein Projekt vor.",
        wordTranslations: [
          { german: "beim Networking-Event", english: "at the networking event" },
          { german: "stelle ich vor", english: "I present" },
          { german: "mein Projekt", english: "my project" },
          { german: "in zwei Minuten", english: "in two minutes" }
        ]
      },
      {
        id: "b2-network-2",
        german: "Eine Gründerin interessiert sich für unser Geschäftsmodell und fragt nach den nächsten Meilensteinen.",
        english: "A founder is interested in our business model and asks about the next milestones.",
        explanation: "sich interessieren für takes für plus accusative. fragen nach asks about something.",
        wordTranslations: [
          { german: "eine Gründerin", english: "a founder" },
          { german: "interessiert sich für", english: "is interested in" },
          { german: "Geschäftsmodell", english: "business model" },
          { german: "fragt nach", english: "asks about" },
          { german: "Meilensteinen", english: "milestones" }
        ]
      },
      {
        id: "b2-network-3",
        german: "Nach dem Gespräch schicke ich ihr eine kurze Zusammenfassung per E-Mail.",
        english: "After the conversation I send her a short summary by email.",
        explanation: "Nach dem Gespräch is a useful transition for follow-up actions.",
        wordTranslations: [
          { german: "nach dem Gespräch", english: "after the conversation" },
          { german: "schicke ich ihr", english: "I send her" },
          { german: "eine kurze Zusammenfassung", english: "a short summary" },
          { german: "per E-Mail", english: "by email" }
        ]
      }
    ],
    vocabulary: [
      { word: "das Geschäftsmodell", meaning: "business model", example: "Unser Geschäftsmodell ist skalierbar.", status: "Learning" },
      { word: "der Meilenstein", meaning: "milestone", example: "Der nächste Meilenstein ist der Launch.", status: "New" },
      { word: "die Zusammenfassung", meaning: "summary", example: "Ich sende eine Zusammenfassung.", status: "Review" }
    ],
    grammarNote: "B2 business German often uses nominalizations: das Gespräch, die Zusammenfassung, der Launch.",
    reward: { xp: 120, badge: "Network Pitcher", practiceCredit: "Counts for today if completed" },
    quiz: [
      { id: "q-b2-network-1", type: "multiple-choice", prompt: "Meilenstein means...", options: ["milestone", "budget", "market"], answer: "milestone", explanation: "der Meilenstein is a milestone in a project." },
      { id: "q-b2-network-2", type: "fill-blank", prompt: "Ich stelle mein Projekt ____.", answer: "vor", explanation: "vorstellen splits: stelle ... vor." },
      { id: "q-b2-network-3", type: "best-reply", prompt: "You want to send a follow-up. Which phrase fits?", options: ["Ich schicke eine kurze Zusammenfassung.", "Ich gebe die Jacke zurück.", "Ich habe den Kassenbon dabei."], answer: "Ich schicke eine kurze Zusammenfassung.", explanation: "Zusammenfassung is a summary after a conversation." },
      { id: "q-b2-network-4", type: "translation", prompt: "Translate: business model", answer: "das Geschäftsmodell", acceptedAnswers: ["Geschaeftsmodell", "Geschäftsmodell", "das Geschäftsmodell"], explanation: "das Geschäftsmodell is common startup vocabulary." }
    ]
  }),
  createLesson({
    id: "b2-immigration-email",
    title: "Immigration office email",
    level: "B2",
    category: "Visa",
    description: "Write a formal email about missing visa documents.",
    scenarioWhy: "Formal written German is essential when you need a clear answer from an office.",
    cultureNote: "Formal emails often use Sehr geehrte Damen und Herren and Konjunktiv II for polite requests.",
    minutes: 15,
    xp: 115,
    difficulty: "Challenging",
    sentences: [
      {
        id: "b2-email-1",
        german: "Sehr geehrte Damen und Herren, ich möchte mich nach dem Stand meines Antrags erkundigen.",
        english: "Dear Sir or Madam, I would like to inquire about the status of my application.",
        explanation: "This is a formal opening when you do not know the exact person's name.",
        wordTranslations: [
          { german: "Sehr geehrte Damen und Herren", english: "Dear Sir or Madam" },
          { german: "ich möchte mich erkundigen", english: "I would like to inquire" },
          { german: "nach dem Stand", english: "about the status" },
          { german: "meines Antrags", english: "of my application" }
        ]
      },
      {
        id: "b2-email-2",
        german: "Die angeforderten Unterlagen habe ich am Montag vollständig hochgeladen.",
        english: "I uploaded the requested documents completely on Monday.",
        explanation: "Putting the documents first emphasizes what the email is about.",
        wordTranslations: [
          { german: "die angeforderten Unterlagen", english: "the requested documents" },
          { german: "habe ich hochgeladen", english: "I uploaded" },
          { german: "am Montag", english: "on Monday" },
          { german: "vollständig", english: "completely" }
        ]
      },
      {
        id: "b2-email-3",
        german: "Könnten Sie mir bitte mitteilen, ob noch weitere Dokumente erforderlich sind?",
        english: "Could you please let me know whether any further documents are required?",
        explanation: "Könnten Sie mir bitte mitteilen...? is a polished formal request for information.",
        wordTranslations: [
          { german: "könnten Sie", english: "could you" },
          { german: "mir bitte mitteilen", english: "please let me know" },
          { german: "ob", english: "whether" },
          { german: "weitere Dokumente", english: "further documents" },
          { german: "erforderlich sind", english: "are required" }
        ]
      }
    ],
    vocabulary: [
      { word: "sich erkundigen", meaning: "to inquire", example: "Ich möchte mich nach dem Stand erkundigen.", status: "New" },
      { word: "die Unterlagen", meaning: "documents", example: "Die Unterlagen sind vollständig.", status: "Learning" },
      { word: "erforderlich", meaning: "required", example: "Weitere Dokumente sind erforderlich.", status: "Review" }
    ],
    grammarNote: "Formal emails often use Konjunktiv II for politeness: Könnten Sie mir bitte mitteilen...?",
    reward: { xp: 115, badge: "Formal Email Pro", practiceCredit: "Counts for today if completed" },
    quiz: [
      { id: "q-b2-email-1", type: "multiple-choice", prompt: "erforderlich means...", options: ["required", "available", "attached"], answer: "required", explanation: "erforderlich means required or necessary." },
      { id: "q-b2-email-2", type: "fill-blank", prompt: "Könnten Sie mir bitte ____?", answer: "mitteilen", explanation: "mitteilen means to inform or let someone know." },
      { id: "q-b2-email-3", type: "best-reply", prompt: "You do not know the exact recipient. Which greeting fits?", options: ["Sehr geehrte Damen und Herren", "Hallo Max", "Tschüss zusammen"], answer: "Sehr geehrte Damen und Herren", explanation: "This is the standard formal greeting for unknown recipients." },
      { id: "q-b2-email-4", type: "translation", prompt: "Translate: required documents", answer: "erforderliche Unterlagen", acceptedAnswers: ["erforderliche Unterlagen", "die erforderlichen Unterlagen"], explanation: "Unterlagen is a common formal word for documents." }
    ]
  }),
  createLesson({
    id: "b2-finanzamt-letter",
    title: "Letter from the Finanzamt",
    level: "B2",
    category: "German culture",
    description: "Understand a tax office letter and ask for clarification about a deadline.",
    scenarioWhy: "Official letters can feel intimidating. This lesson teaches deadline and clarification language.",
    cultureNote: "Frist means deadline. If you cannot meet it, ask early for Fristverlängerung.",
    minutes: 16,
    xp: 120,
    difficulty: "Challenging",
    sentences: [
      {
        id: "b2-tax-1",
        german: "Ich erhalte einen Brief vom Finanzamt mit einer Frist von zwei Wochen.",
        english: "I receive a letter from the tax office with a deadline of two weeks.",
        explanation: "eine Frist von... means a deadline of a specific length.",
        wordTranslations: [
          { german: "ich erhalte", english: "I receive" },
          { german: "das Finanzamt", english: "the tax office" },
          { german: "eine Frist", english: "a deadline" },
          { german: "von zwei Wochen", english: "of two weeks" }
        ]
      },
      {
        id: "b2-tax-2",
        german: "In dem Schreiben steht, dass noch Belege fehlen.",
        english: "The letter says that receipts or supporting documents are still missing.",
        explanation: "In dem Schreiben steht... is a very useful phrase for explaining what a letter says.",
        wordTranslations: [
          { german: "in dem Schreiben", english: "in the letter" },
          { german: "steht", english: "it says" },
          { german: "Belege", english: "receipts/supporting documents" },
          { german: "fehlen", english: "are missing" }
        ]
      },
      {
        id: "b2-tax-3",
        german: "Ich bitte um eine kurze Rückmeldung, welche Unterlagen genau benötigt werden.",
        english: "I ask for a short reply about exactly which documents are needed.",
        explanation: "Ich bitte um... is formal and concise for requesting action in writing.",
        wordTranslations: [
          { german: "ich bitte um", english: "I ask for" },
          { german: "eine kurze Rückmeldung", english: "a short reply" },
          { german: "welche Unterlagen", english: "which documents" },
          { german: "benötigt werden", english: "are needed" }
        ]
      }
    ],
    vocabulary: [
      { word: "das Finanzamt", meaning: "tax office", example: "Das Finanzamt schickt einen Brief.", status: "New" },
      { word: "die Frist", meaning: "deadline", example: "Die Frist endet am Freitag.", status: "Learning" },
      { word: "der Beleg", meaning: "receipt/supporting document", example: "Bitte senden Sie die Belege.", status: "Review" }
    ],
    grammarNote: "Passive forms like benötigt werden are common in official writing when the person doing the action is not important.",
    reward: { xp: 120, badge: "Deadline Decoder", practiceCredit: "Counts for today if completed" },
    quiz: [
      { id: "q-b2-tax-1", type: "multiple-choice", prompt: "What is das Finanzamt?", options: ["tax office", "health insurance", "bakery"], answer: "tax office", explanation: "Das Finanzamt handles tax matters." },
      { id: "q-b2-tax-2", type: "fill-blank", prompt: "Die ____ endet am Freitag.", answer: "Frist", explanation: "Frist is the German word for deadline." },
      { id: "q-b2-tax-3", type: "best-reply", prompt: "You need clarification in writing. Which phrase fits?", options: ["Ich bitte um eine kurze Rückmeldung.", "Ich nehme zwei Brötchen.", "Ist dieser Platz frei?"], answer: "Ich bitte um eine kurze Rückmeldung.", explanation: "This is formal and appropriate for office emails." },
      { id: "q-b2-tax-4", type: "translation", prompt: "Translate: Which documents are needed?", answer: "Welche Unterlagen werden benötigt?", acceptedAnswers: ["Welche Unterlagen werden benoetigt", "Welche Unterlagen werden benötigt"], explanation: "werden benötigt is a passive form common in official writing." }
    ]
  }),
  createLesson({
    id: "b2-parent-teacher-meeting",
    title: "Parent-teacher meeting",
    level: "B2",
    category: "German culture",
    description: "Discuss a child's progress, homework, and support at school.",
    scenarioWhy: "School conversations need polite concern, clear questions, and collaborative language.",
    cultureNote: "Elterngespräch is a common school meeting format. Teachers often discuss strengths and support needs.",
    minutes: 15,
    xp: 115,
    difficulty: "Challenging",
    sentences: [
      {
        id: "b2-school-1",
        german: "Beim Elterngespräch frage ich, wie sich mein Kind im Unterricht beteiligt.",
        english: "At the parent-teacher meeting, I ask how my child participates in class.",
        explanation: "sich beteiligen means to participate and is common in school feedback.",
        wordTranslations: [
          { german: "beim Elterngespräch", english: "at the parent-teacher meeting" },
          { german: "frage ich", english: "I ask" },
          { german: "mein Kind", english: "my child" },
          { german: "sich beteiligt", english: "participates" }
        ]
      },
      {
        id: "b2-school-2",
        german: "Die Lehrerin erklärt, dass die Hausaufgaben meistens sorgfältig gemacht werden.",
        english: "The teacher explains that the homework is usually done carefully.",
        explanation: "sorgfältig is a useful feedback word meaning careful or thorough.",
        wordTranslations: [
          { german: "die Lehrerin", english: "the teacher" },
          { german: "erklärt", english: "explains" },
          { german: "Hausaufgaben", english: "homework" },
          { german: "meistens", english: "usually" },
          { german: "sorgfältig", english: "carefully" }
        ]
      },
      {
        id: "b2-school-3",
        german: "Wir besprechen, wie wir das Lesen zu Hause besser unterstützen können.",
        english: "We discuss how we can better support reading at home.",
        explanation: "besprechen is stronger than sprechen and means to discuss a topic with purpose.",
        wordTranslations: [
          { german: "wir besprechen", english: "we discuss" },
          { german: "das Lesen", english: "reading" },
          { german: "zu Hause", english: "at home" },
          { german: "unterstützen können", english: "can support" }
        ]
      }
    ],
    vocabulary: [
      { word: "das Elterngespräch", meaning: "parent-teacher meeting", example: "Das Elterngespräch ist am Dienstag.", status: "New" },
      { word: "sich beteiligen", meaning: "to participate", example: "Mein Kind beteiligt sich oft.", status: "Learning" },
      { word: "unterstützen", meaning: "to support", example: "Wir unterstützen das Lesen zu Hause.", status: "Review" }
    ],
    grammarNote: "Questions inside statements use verb-final order: wie sich mein Kind beteiligt.",
    reward: { xp: 115, badge: "School Partner", practiceCredit: "Counts for today if completed" },
    quiz: [
      { id: "q-b2-school-1", type: "multiple-choice", prompt: "What is das Elterngespräch?", options: ["parent-teacher meeting", "job interview", "tax letter"], answer: "parent-teacher meeting", explanation: "Eltern are parents; Gespräch is conversation or meeting." },
      { id: "q-b2-school-2", type: "fill-blank", prompt: "Wie können wir das Lesen zu Hause ____?", answer: "unterstützen", explanation: "unterstützen means to support." },
      { id: "q-b2-school-3", type: "best-reply", prompt: "You want to ask about participation. Which sentence fits?", options: ["Wie beteiligt sich mein Kind im Unterricht?", "Wie hoch ist die Warmmiete?", "Wann fährt der Zug ab?"], answer: "Wie beteiligt sich mein Kind im Unterricht?", explanation: "sich beteiligen is the school participation phrase." },
      { id: "q-b2-school-4", type: "translation", prompt: "Translate: We discuss the homework.", answer: "Wir besprechen die Hausaufgaben.", acceptedAnswers: ["Wir besprechen die Hausaufgaben"], explanation: "besprechen + accusative means to discuss something." }
    ]
  })
];

export const savedWords = lessons.flatMap((lesson) =>
  lesson.vocabulary.map((item) => ({
    ...item,
    lessonId: lesson.id,
    lessonTitle: lesson.title,
    level: lesson.level
  }))
);

export const achievements = [
  { title: "7-Day Streak", detail: "Practice every day this week", status: "Unlocked", progress: 100 },
  { title: "Apartment Hunter", detail: "Master two housing scenarios", status: "Unlocked", progress: 100 },
  { title: "Interview Ready", detail: "Score 80% on job lessons", status: "In progress", progress: 68 },
  { title: "Official-Life Calm", detail: "Finish Bürgeramt, visa, and tax lessons", status: "In progress", progress: 74 }
] as const;

export const dailyPracticeLoop: DailyPracticeStep[] = [
  { title: "Listen first", detail: "Hear the German sentence before reading the English." },
  { title: "Repeat slowly", detail: "Use the slow button and copy the rhythm out loud." },
  { title: "Reveal meaning", detail: "Open sentence English and tap word chips only after listening." },
  { title: "Answer from memory", detail: "Finish the quiz before checking explanations." },
  { title: "Review weak words", detail: "Hard flashcards come back sooner in the mock review loop." }
];

export const weeklyActivity = [
  { day: "Mon", xp: 120, minutes: 18 },
  { day: "Tue", xp: 80, minutes: 12 },
  { day: "Wed", xp: 155, minutes: 24 },
  { day: "Thu", xp: 95, minutes: 16 },
  { day: "Fri", xp: 140, minutes: 21 },
  { day: "Sat", xp: 60, minutes: 9 },
  { day: "Sun", xp: 110, minutes: 17 }
] as const;

export const scenarioMastery = [
  { scenario: "Daily life", level: "A2", progress: 72 },
  { scenario: "Apartment", level: "A2", progress: 66 },
  { scenario: "Job", level: "B1", progress: 58 },
  { scenario: "Visa and offices", level: "B1", progress: 61 },
  { scenario: "Travel", level: "A1", progress: 44 },
  { scenario: "German culture", level: "B2", progress: 39 }
] as const;

export const weakAreas = [
  {
    title: "Office vocabulary",
    detail: "You miss words like Unterlagen, Termin, and nachreichen.",
    action: "Review Bürgeramt and visa lessons"
  },
  {
    title: "Listening at normal speed",
    detail: "Slow playback is comfortable, but normal-speed dictation needs more reps.",
    action: "Repeat each sentence three times"
  },
  {
    title: "Verb-final clauses",
    detail: "weil, dass, and ob still need practice in real sentences.",
    action: "Open grammar notes after each story"
  }
] as const;

export const learnerStats = {
  streakDays: 9,
  missedDaysThisWeek: 1,
  streakRule: "Miss a day and the streak resets. Complete any lesson to start again.",
  xp: 2480,
  weeklyGoalXp: 760,
  weeklyGoalTarget: 900,
  wordsLearned: savedWords.length,
  reviewDue: 18,
  lessonsCompleted: 24,
  currentLevel: "A2",
  levelProgress: 71
} as const;

export function getLesson(id: string) {
  return lessons.find((lesson) => lesson.id === id);
}
