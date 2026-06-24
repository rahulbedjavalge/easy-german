export type ConnectorGroup = "Coordinating" | "Subordinating" | "Adverbial" | "Two-part";
export type ConnectorLevel = "A1" | "A2" | "B1" | "B2";

export type ConnectorExample = {
  german: string;
  english: string;
};

export type GermanConnector = {
  id: string;
  german: string;
  english: string;
  level: ConnectorLevel;
  group: ConnectorGroup;
  useWhen: string;
  wordOrder: string;
  pattern: string;
  examples: ConnectorExample[];
  commonMistake: string;
};

export const connectorRules = [
  {
    title: "Coordinating connectors",
    rule: "They connect two main clauses. The verb stays in the normal second position.",
    examples: ["und", "aber", "oder", "denn", "sondern"]
  },
  {
    title: "Subordinating connectors",
    rule: "They start a dependent clause. The conjugated verb moves to the end.",
    examples: ["weil", "dass", "wenn", "obwohl", "damit"]
  },
  {
    title: "Adverbial connectors",
    rule: "They often stand in position 1. The conjugated verb comes immediately after them.",
    examples: ["deshalb", "trotzdem", "danach", "außerdem", "sonst"]
  },
  {
    title: "Two-part connectors",
    rule: "They connect balanced ideas. Learn them as fixed pairs.",
    examples: ["entweder...oder", "nicht nur...sondern auch", "sowohl...als auch"]
  }
] as const;

export const connectors: GermanConnector[] = [
  {
    id: "und",
    german: "und",
    english: "and",
    level: "A1",
    group: "Coordinating",
    useWhen: "Add one idea to another.",
    wordOrder: "No special change. Verb stays position 2 in each main clause.",
    pattern: "main clause + und + main clause",
    examples: [
      { german: "Ich lerne Deutsch und ich höre jeden Tag zu.", english: "I learn German and I listen every day." },
      { german: "Ich trinke Kaffee und lese eine Geschichte.", english: "I drink coffee and read a story." }
    ],
    commonMistake: "Do not move the verb to the end after und."
  },
  {
    id: "aber",
    german: "aber",
    english: "but",
    level: "A1",
    group: "Coordinating",
    useWhen: "Show contrast or a small problem.",
    wordOrder: "No special change. Verb stays position 2.",
    pattern: "main clause + aber + main clause",
    examples: [
      { german: "Ich verstehe viel, aber ich spreche langsam.", english: "I understand a lot, but I speak slowly." },
      { german: "Die Wohnung ist schön, aber sie ist teuer.", english: "The apartment is nice, but it is expensive." }
    ],
    commonMistake: "aber does not send the verb to the end."
  },
  {
    id: "oder",
    german: "oder",
    english: "or",
    level: "A1",
    group: "Coordinating",
    useWhen: "Give a choice.",
    wordOrder: "No special change. Verb stays position 2.",
    pattern: "option A + oder + option B",
    examples: [
      { german: "Möchten Sie Tee oder Kaffee?", english: "Would you like tea or coffee?" },
      { german: "Ich kann heute oder morgen kommen.", english: "I can come today or tomorrow." }
    ],
    commonMistake: "Do not use oder when you mean but; use aber for contrast."
  },
  {
    id: "denn",
    german: "denn",
    english: "because, for",
    level: "A2",
    group: "Coordinating",
    useWhen: "Give a reason without changing word order.",
    wordOrder: "Verb stays position 2 after denn.",
    pattern: "main clause + denn + main clause",
    examples: [
      { german: "Ich bleibe zu Hause, denn ich bin krank.", english: "I am staying home because I am sick." },
      { german: "Ich lerne heute, denn morgen habe ich einen Test.", english: "I am studying today because tomorrow I have a test." }
    ],
    commonMistake: "denn and weil both mean because, but weil sends the verb to the end."
  },
  {
    id: "sondern",
    german: "sondern",
    english: "but rather",
    level: "A2",
    group: "Coordinating",
    useWhen: "Correct a negative statement.",
    wordOrder: "No special change. Use after nicht or kein.",
    pattern: "not A + sondern + B",
    examples: [
      { german: "Ich wohne nicht in München, sondern in Berlin.", english: "I do not live in Munich, but rather in Berlin." },
      { german: "Das ist kein Termin, sondern eine Frage.", english: "That is not an appointment, but rather a question." }
    ],
    commonMistake: "Use aber for normal contrast, but sondern after a negated correction."
  },
  {
    id: "weil",
    german: "weil",
    english: "because",
    level: "A2",
    group: "Subordinating",
    useWhen: "Give a reason in everyday speech.",
    wordOrder: "Conjugated verb moves to the end of the weil-clause.",
    pattern: "main clause + weil + subject + ... + verb",
    examples: [
      { german: "Ich rufe an, weil ich Hilfe brauche.", english: "I am calling because I need help." },
      { german: "Ich lerne Deutsch, weil ich in Deutschland arbeite.", english: "I learn German because I work in Germany." }
    ],
    commonMistake: "Do not say weil ich brauche Hilfe in standard written German."
  },
  {
    id: "dass",
    german: "dass",
    english: "that",
    level: "A2",
    group: "Subordinating",
    useWhen: "Report what someone says, thinks, knows, or hopes.",
    wordOrder: "Conjugated verb moves to the end.",
    pattern: "Ich denke, dass + subject + ... + verb",
    examples: [
      { german: "Ich denke, dass der Termin wichtig ist.", english: "I think that the appointment is important." },
      { german: "Sie sagt, dass die Karte per Post kommt.", english: "She says that the card will arrive by mail." }
    ],
    commonMistake: "Do not confuse dass with das. dass connects clauses."
  },
  {
    id: "wenn",
    german: "wenn",
    english: "if, when",
    level: "A2",
    group: "Subordinating",
    useWhen: "Talk about conditions or repeated times.",
    wordOrder: "Verb goes to the end of the wenn-clause.",
    pattern: "wenn + subject + ... + verb, verb + subject ...",
    examples: [
      { german: "Wenn ich Zeit habe, lerne ich Deutsch.", english: "If I have time, I learn German." },
      { german: "Ruf mich an, wenn du Hilfe brauchst.", english: "Call me when you need help." }
    ],
    commonMistake: "When the wenn-clause comes first, the next clause starts with the verb."
  },
  {
    id: "ob",
    german: "ob",
    english: "whether, if",
    level: "A2",
    group: "Subordinating",
    useWhen: "Introduce an indirect yes/no question.",
    wordOrder: "Conjugated verb goes to the end.",
    pattern: "Ich frage, ob + subject + ... + verb",
    examples: [
      { german: "Ich frage, ob der Termin noch frei ist.", english: "I ask whether the appointment is still available." },
      { german: "Können Sie mir sagen, ob Dokumente fehlen?", english: "Can you tell me whether documents are missing?" }
    ],
    commonMistake: "Use ob for whether, not wenn, in indirect yes/no questions."
  },
  {
    id: "als",
    german: "als",
    english: "when, than",
    level: "B1",
    group: "Subordinating",
    useWhen: "Talk about a one-time event in the past, or compare.",
    wordOrder: "For time clauses, verb goes to the end.",
    pattern: "als + subject + ... + verb",
    examples: [
      { german: "Als ich nach Berlin kam, sprach ich wenig Deutsch.", english: "When I came to Berlin, I spoke little German." },
      { german: "Diese Wohnung ist größer als die alte.", english: "This apartment is bigger than the old one." }
    ],
    commonMistake: "Use als for one past event; use wenn for repeated events or conditions."
  },
  {
    id: "obwohl",
    german: "obwohl",
    english: "although",
    level: "B1",
    group: "Subordinating",
    useWhen: "Show contrast with an unexpected result.",
    wordOrder: "Verb goes to the end of the obwohl-clause.",
    pattern: "main clause + obwohl + subject + ... + verb",
    examples: [
      { german: "Ich gehe zur Arbeit, obwohl ich müde bin.", english: "I go to work although I am tired." },
      { german: "Die Wohnung ist beliebt, obwohl sie klein ist.", english: "The apartment is popular although it is small." }
    ],
    commonMistake: "Do not use trotzdem and obwohl in the same clause."
  },
  {
    id: "damit",
    german: "damit",
    english: "so that",
    level: "B1",
    group: "Subordinating",
    useWhen: "Explain a purpose or goal.",
    wordOrder: "Verb goes to the end.",
    pattern: "main clause + damit + subject + ... + verb",
    examples: [
      { german: "Ich wiederhole den Satz, damit ich besser spreche.", english: "I repeat the sentence so that I speak better." },
      { german: "Ich schreibe es auf, damit ich es nicht vergesse.", english: "I write it down so that I do not forget it." }
    ],
    commonMistake: "Use damit when the subject changes or the purpose is explicit."
  },
  {
    id: "bevor",
    german: "bevor",
    english: "before",
    level: "B1",
    group: "Subordinating",
    useWhen: "Say what happens before another action.",
    wordOrder: "Verb goes to the end.",
    pattern: "bevor + subject + ... + verb",
    examples: [
      { german: "Ich höre den Satz, bevor ich ihn lese.", english: "I listen to the sentence before I read it." },
      { german: "Bevor ich unterschreibe, lese ich den Vertrag.", english: "Before I sign, I read the contract." }
    ],
    commonMistake: "If the bevor-clause comes first, the next clause starts with the verb."
  },
  {
    id: "nachdem",
    german: "nachdem",
    english: "after",
    level: "B1",
    group: "Subordinating",
    useWhen: "Say what happens after another completed action.",
    wordOrder: "Verb goes to the end.",
    pattern: "nachdem + subject + ... + verb",
    examples: [
      { german: "Nachdem ich den Text gehört habe, lese ich ihn laut.", english: "After I have heard the text, I read it aloud." },
      { german: "Nachdem ich die Unterlagen hochgeladen hatte, bekam ich eine Antwort.", english: "After I had uploaded the documents, I got a reply." }
    ],
    commonMistake: "nachdem often needs a completed action, so perfect or past perfect is common."
  },
  {
    id: "waehrend",
    german: "während",
    english: "while, during",
    level: "B1",
    group: "Subordinating",
    useWhen: "Talk about two actions happening at the same time.",
    wordOrder: "Verb goes to the end in clause use.",
    pattern: "während + subject + ... + verb",
    examples: [
      { german: "Ich höre Deutsch, während ich zur Arbeit fahre.", english: "I listen to German while I travel to work." },
      { german: "Während des Termins mache ich Notizen.", english: "During the appointment I take notes." }
    ],
    commonMistake: "während can be a connector or a preposition. The grammar changes."
  },
  {
    id: "falls",
    german: "falls",
    english: "in case, if",
    level: "B1",
    group: "Subordinating",
    useWhen: "Talk about a possible situation.",
    wordOrder: "Verb goes to the end.",
    pattern: "falls + subject + ... + verb",
    examples: [
      { german: "Falls ich später komme, rufe ich an.", english: "In case I come later, I will call." },
      { german: "Nehmen Sie den Ausweis mit, falls er gebraucht wird.", english: "Take the ID with you in case it is needed." }
    ],
    commonMistake: "falls sounds a little more conditional than wenn."
  },
  {
    id: "bis",
    german: "bis",
    english: "until",
    level: "B1",
    group: "Subordinating",
    useWhen: "Set an endpoint in time.",
    wordOrder: "Verb goes to the end.",
    pattern: "bis + subject + ... + verb",
    examples: [
      { german: "Ich warte, bis der Mitarbeiter mich aufruft.", english: "I wait until the employee calls me." },
      { german: "Lernen Sie weiter, bis der Satz leicht klingt.", english: "Keep learning until the sentence sounds easy." }
    ],
    commonMistake: "bis gives an endpoint; seit gives a starting point in the past."
  },
  {
    id: "seitdem",
    german: "seitdem",
    english: "since",
    level: "B1",
    group: "Subordinating",
    useWhen: "Say that something has been true since a point in time.",
    wordOrder: "Verb goes to the end.",
    pattern: "seitdem + subject + ... + verb",
    examples: [
      { german: "Seitdem ich jeden Tag höre, verstehe ich mehr.", english: "Since I listen every day, I understand more." },
      { german: "Ich fühle mich sicherer, seitdem ich übe.", english: "I feel more confident since I practice." }
    ],
    commonMistake: "Use seitdem for time, not for reasons."
  },
  {
    id: "sobald",
    german: "sobald",
    english: "as soon as",
    level: "B1",
    group: "Subordinating",
    useWhen: "Say one action starts immediately after another.",
    wordOrder: "Verb goes to the end.",
    pattern: "sobald + subject + ... + verb",
    examples: [
      { german: "Ich melde mich, sobald ich eine Antwort bekomme.", english: "I will contact you as soon as I get an answer." },
      { german: "Sobald der Kurs beginnt, übe ich täglich.", english: "As soon as the course starts, I practice daily." }
    ],
    commonMistake: "Do not forget verb-first order after a fronted sobald-clause."
  },
  {
    id: "solange",
    german: "solange",
    english: "as long as",
    level: "B1",
    group: "Subordinating",
    useWhen: "Say something is true during the same period.",
    wordOrder: "Verb goes to the end.",
    pattern: "solange + subject + ... + verb",
    examples: [
      { german: "Solange ich hier wohne, lerne ich Deutsch.", english: "As long as I live here, I learn German." },
      { german: "Ich übe weiter, solange ich Zeit habe.", english: "I keep practicing as long as I have time." }
    ],
    commonMistake: "solange is about duration, not cause."
  },
  {
    id: "indem",
    german: "indem",
    english: "by, by means of",
    level: "B2",
    group: "Subordinating",
    useWhen: "Explain how something is done.",
    wordOrder: "Verb goes to the end.",
    pattern: "main clause + indem + subject + ... + verb",
    examples: [
      { german: "Ich verbessere meine Aussprache, indem ich laut wiederhole.", english: "I improve my pronunciation by repeating out loud." },
      { german: "Sie spart Zeit, indem sie die Unterlagen online hochlädt.", english: "She saves time by uploading the documents online." }
    ],
    commonMistake: "indem answers how, not why."
  },
  {
    id: "sodass",
    german: "sodass",
    english: "so that, with the result that",
    level: "B2",
    group: "Subordinating",
    useWhen: "Show a result.",
    wordOrder: "Verb goes to the end.",
    pattern: "main clause + sodass + subject + ... + verb",
    examples: [
      { german: "Ich übe täglich, sodass ich schneller antworte.", english: "I practice daily so that I answer faster." },
      { german: "Der Satz war langsam, sodass ich jedes Wort verstanden habe.", english: "The sentence was slow, so I understood every word." }
    ],
    commonMistake: "damit is purpose; sodass is result."
  },
  {
    id: "deshalb",
    german: "deshalb",
    english: "therefore, for that reason",
    level: "A2",
    group: "Adverbial",
    useWhen: "Show a result or consequence.",
    wordOrder: "Connector in position 1, verb immediately after it.",
    pattern: "reason. Deshalb + verb + subject ...",
    examples: [
      { german: "Ich habe morgen einen Termin. Deshalb lerne ich die Wörter heute.", english: "I have an appointment tomorrow. Therefore I learn the words today." },
      { german: "Der Zug fährt bald. Deshalb gehe ich jetzt.", english: "The train leaves soon. Therefore I am going now." }
    ],
    commonMistake: "Do not write Deshalb ich lerne. Write Deshalb lerne ich."
  },
  {
    id: "darum",
    german: "darum",
    english: "therefore, that's why",
    level: "A2",
    group: "Adverbial",
    useWhen: "Give a result in a natural spoken style.",
    wordOrder: "Verb comes directly after darum when darum is first.",
    pattern: "Darum + verb + subject ...",
    examples: [
      { german: "Ich bin neu in Deutschland. Darum übe ich jeden Tag.", english: "I am new in Germany. That's why I practice every day." },
      { german: "Es regnet. Darum nehme ich die Bahn.", english: "It is raining. That's why I take the train." }
    ],
    commonMistake: "darum and deshalb are similar; both need verb-second order."
  },
  {
    id: "deswegen",
    german: "deswegen",
    english: "therefore, because of that",
    level: "A2",
    group: "Adverbial",
    useWhen: "Give a consequence in everyday speech.",
    wordOrder: "Verb comes directly after deswegen when it is first.",
    pattern: "Deswegen + verb + subject ...",
    examples: [
      { german: "Ich verstehe die Frage nicht. Deswegen bitte ich um Hilfe.", english: "I do not understand the question. Because of that I ask for help." },
      { german: "Die Praxis ist voll. Deswegen warte ich draußen.", english: "The doctor's office is full. Therefore I wait outside." }
    ],
    commonMistake: "Do not combine deswegen with weil in the same clause."
  },
  {
    id: "trotzdem",
    german: "trotzdem",
    english: "nevertheless, still",
    level: "B1",
    group: "Adverbial",
    useWhen: "Show an unexpected contrast.",
    wordOrder: "Trotzdem in position 1, verb immediately after it.",
    pattern: "problem. Trotzdem + verb + subject ...",
    examples: [
      { german: "Ich bin müde. Trotzdem übe ich zehn Minuten.", english: "I am tired. Nevertheless I practice for ten minutes." },
      { german: "Die Grammatik ist schwer. Trotzdem verstehe ich den Satz.", english: "The grammar is difficult. Still I understand the sentence." }
    ],
    commonMistake: "obwohl sends the verb to the end; trotzdem needs verb-second."
  },
  {
    id: "allerdings",
    german: "allerdings",
    english: "however, though",
    level: "B1",
    group: "Adverbial",
    useWhen: "Add a limitation or polite contrast.",
    wordOrder: "Verb-second if allerdings starts the sentence.",
    pattern: "Allerdings + verb + subject ...",
    examples: [
      { german: "Die Wohnung gefällt mir. Allerdings ist sie sehr teuer.", english: "I like the apartment. However, it is very expensive." },
      { german: "Der Termin passt. Allerdings komme ich zehn Minuten später.", english: "The appointment works. However, I will come ten minutes later." }
    ],
    commonMistake: "allerdings is softer and more formal than aber."
  },
  {
    id: "jedoch",
    german: "jedoch",
    english: "however",
    level: "B1",
    group: "Adverbial",
    useWhen: "Write a formal contrast.",
    wordOrder: "Verb-second if jedoch starts the sentence.",
    pattern: "Jedoch + verb + subject ...",
    examples: [
      { german: "Ich habe die Unterlagen hochgeladen. Jedoch fehlt noch eine Bestätigung.", english: "I uploaded the documents. However, one confirmation is still missing." },
      { german: "Der Kurs ist gut. Jedoch brauche ich mehr Aussprachetraining.", english: "The course is good. However, I need more pronunciation training." }
    ],
    commonMistake: "jedoch sounds more written/formal than aber."
  },
  {
    id: "ausserdem",
    german: "außerdem",
    english: "besides, additionally",
    level: "A2",
    group: "Adverbial",
    useWhen: "Add another point.",
    wordOrder: "Verb-second if außerdem is first.",
    pattern: "Außerdem + verb + subject ...",
    examples: [
      { german: "Ich lerne neue Wörter. Außerdem höre ich die Sätze.", english: "I learn new words. Additionally I listen to the sentences." },
      { german: "Die Wohnung ist hell. Außerdem liegt sie zentral.", english: "The apartment is bright. Besides, it is centrally located." }
    ],
    commonMistake: "Do not write Außerdem ich höre. Write Außerdem höre ich."
  },
  {
    id: "dann",
    german: "dann",
    english: "then",
    level: "A1",
    group: "Adverbial",
    useWhen: "Put actions in order.",
    wordOrder: "Verb-second if dann is first.",
    pattern: "Dann + verb + subject ...",
    examples: [
      { german: "Zuerst höre ich den Satz. Dann spreche ich ihn nach.", english: "First I listen to the sentence. Then I repeat it." },
      { german: "Ich kaufe Brot. Dann gehe ich nach Hause.", english: "I buy bread. Then I go home." }
    ],
    commonMistake: "dann starts a main clause, so the verb comes next."
  },
  {
    id: "danach",
    german: "danach",
    english: "after that",
    level: "A2",
    group: "Adverbial",
    useWhen: "Continue a sequence.",
    wordOrder: "Verb-second if danach is first.",
    pattern: "Danach + verb + subject ...",
    examples: [
      { german: "Ich lese die Übersetzung. Danach mache ich das Quiz.", english: "I read the translation. After that I do the quiz." },
      { german: "Der Termin endet um zehn. Danach fahre ich zur Arbeit.", english: "The appointment ends at ten. After that I go to work." }
    ],
    commonMistake: "danach is after that; nachdem starts a dependent clause."
  },
  {
    id: "vorher",
    german: "vorher",
    english: "before that",
    level: "A2",
    group: "Adverbial",
    useWhen: "Refer to an earlier action.",
    wordOrder: "Verb-second if vorher is first.",
    pattern: "Vorher + verb + subject ...",
    examples: [
      { german: "Um neun habe ich einen Termin. Vorher drucke ich die Unterlagen aus.", english: "At nine I have an appointment. Before that I print the documents." },
      { german: "Ich spreche den Satz nach. Vorher höre ich ihn langsam.", english: "I repeat the sentence. Before that I listen to it slowly." }
    ],
    commonMistake: "vorher is not the same as bevor; bevor introduces a clause."
  },
  {
    id: "zuerst",
    german: "zuerst",
    english: "first",
    level: "A1",
    group: "Adverbial",
    useWhen: "Start a sequence.",
    wordOrder: "Verb-second if zuerst is first.",
    pattern: "Zuerst + verb + subject ...",
    examples: [
      { german: "Zuerst höre ich. Dann lese ich.", english: "First I listen. Then I read." },
      { german: "Zuerst zeige ich meinen Ausweis.", english: "First I show my ID." }
    ],
    commonMistake: "After zuerst, put the verb right away: Zuerst höre ich."
  },
  {
    id: "schliesslich",
    german: "schließlich",
    english: "finally, after all",
    level: "B1",
    group: "Adverbial",
    useWhen: "Finish a sequence or justify a point.",
    wordOrder: "Verb-second if schließlich is first.",
    pattern: "Schließlich + verb + subject ...",
    examples: [
      { german: "Schließlich wiederhole ich den ganzen Dialog.", english: "Finally I repeat the whole dialogue." },
      { german: "Ich lerne jeden Tag. Schließlich möchte ich sicher sprechen.", english: "I learn every day. After all, I want to speak confidently." }
    ],
    commonMistake: "schließlich can mean finally or after all; context decides."
  },
  {
    id: "sonst",
    german: "sonst",
    english: "otherwise, else",
    level: "A2",
    group: "Adverbial",
    useWhen: "Warn about what happens if not, or ask anything else.",
    wordOrder: "Verb-second if sonst starts a clause.",
    pattern: "Sonst + verb + subject ...",
    examples: [
      { german: "Ich muss jetzt gehen, sonst verpasse ich den Zug.", english: "I must go now, otherwise I will miss the train." },
      { german: "Sonst noch etwas?", english: "Anything else?" }
    ],
    commonMistake: "sonst can mean otherwise or else depending on context."
  },
  {
    id: "naemlich",
    german: "nämlich",
    english: "namely, you see",
    level: "B1",
    group: "Adverbial",
    useWhen: "Explain or specify a reason already hinted at.",
    wordOrder: "Usually appears inside the sentence, not first.",
    pattern: "subject + verb + nämlich + detail",
    examples: [
      { german: "Ich kann morgen nicht kommen. Ich habe nämlich einen Termin.", english: "I cannot come tomorrow. You see, I have an appointment." },
      { german: "Ich übe langsam. Ich möchte nämlich klarer sprechen.", english: "I practice slowly. You see, I want to speak more clearly." }
    ],
    commonMistake: "nämlich usually does not start a sentence in natural German."
  },
  {
    id: "entweder-oder",
    german: "entweder...oder",
    english: "either...or",
    level: "A2",
    group: "Two-part",
    useWhen: "Show two alternatives.",
    wordOrder: "Keep each part attached to its option.",
    pattern: "entweder A oder B",
    examples: [
      { german: "Entweder mache ich heute das Quiz oder ich wiederhole die Wörter.", english: "Either I do the quiz today or I repeat the words." },
      { german: "Wir treffen uns entweder Montag oder Dienstag.", english: "We meet either Monday or Tuesday." }
    ],
    commonMistake: "Do not use oder twice. Use entweder only once."
  },
  {
    id: "weder-noch",
    german: "weder...noch",
    english: "neither...nor",
    level: "B1",
    group: "Two-part",
    useWhen: "Negate two options.",
    wordOrder: "Use neither option without extra nicht.",
    pattern: "weder A noch B",
    examples: [
      { german: "Ich habe weder Zeit noch Energie.", english: "I have neither time nor energy." },
      { german: "Der Satz ist weder lang noch schwer.", english: "The sentence is neither long nor difficult." }
    ],
    commonMistake: "Do not add nicht with weder...noch."
  },
  {
    id: "sowohl-als-auch",
    german: "sowohl...als auch",
    english: "both...and",
    level: "B1",
    group: "Two-part",
    useWhen: "Include two positive options.",
    wordOrder: "Put one option after sowohl and the other after als auch.",
    pattern: "sowohl A als auch B",
    examples: [
      { german: "Ich übe sowohl Grammatik als auch Aussprache.", english: "I practice both grammar and pronunciation." },
      { german: "Die Lektion hilft sowohl im Beruf als auch im Alltag.", english: "The lesson helps both at work and in daily life." }
    ],
    commonMistake: "Keep als auch together as the second part."
  },
  {
    id: "nicht-nur-sondern-auch",
    german: "nicht nur...sondern auch",
    english: "not only...but also",
    level: "B1",
    group: "Two-part",
    useWhen: "Add a stronger second point.",
    wordOrder: "Use sondern auch for the second positive addition.",
    pattern: "nicht nur A, sondern auch B",
    examples: [
      { german: "Ich lerne nicht nur Wörter, sondern auch ganze Sätze.", english: "I learn not only words, but also whole sentences." },
      { german: "DeutschFlow trainiert nicht nur Lesen, sondern auch Hören.", english: "DeutschFlow trains not only reading, but also listening." }
    ],
    commonMistake: "Do not use aber after nicht nur. Use sondern auch."
  },
  {
    id: "zwar-aber",
    german: "zwar...aber",
    english: "admittedly...but",
    level: "B2",
    group: "Two-part",
    useWhen: "Concede one point, then give the important contrast.",
    wordOrder: "zwar marks the concession; aber introduces the contrast.",
    pattern: "zwar A, aber B",
    examples: [
      { german: "Die Grammatik ist zwar schwer, aber sie wird klarer.", english: "The grammar is admittedly hard, but it becomes clearer." },
      { german: "Ich spreche zwar langsam, aber ich werde sicherer.", english: "I admittedly speak slowly, but I am becoming more confident." }
    ],
    commonMistake: "zwar alone feels unfinished; it usually needs aber."
  },
  {
    id: "einerseits-andererseits",
    german: "einerseits...andererseits",
    english: "on the one hand...on the other hand",
    level: "B2",
    group: "Two-part",
    useWhen: "Balance two sides of an argument.",
    wordOrder: "Each part can start a main clause with verb-second order.",
    pattern: "Einerseits + verb + subject, andererseits + verb + subject",
    examples: [
      { german: "Einerseits ist Deutsch schwer, andererseits ist es sehr logisch.", english: "On the one hand German is hard, on the other hand it is very logical." },
      { german: "Einerseits möchte ich schnell sprechen, andererseits brauche ich klare Aussprache.", english: "On the one hand I want to speak fast, on the other hand I need clear pronunciation." }
    ],
    commonMistake: "Use this for balanced arguments, not simple everyday contrast."
  }
];

export const connectorGroups: ConnectorGroup[] = ["Coordinating", "Subordinating", "Adverbial", "Two-part"];
export const connectorLevels: Array<ConnectorLevel | "All"> = ["All", "A1", "A2", "B1", "B2"];
