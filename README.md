# DeutschFlow AI

DeutschFlow AI is a free German learning web app built with Next.js App Router, TypeScript, and Tailwind CSS. It helps learners practice German through real-life situations like the Bürgeramt, apartment viewings, job interviews, health insurance calls, conversation practice, quizzes, vocabulary, connectors, flashcards, pronunciation, and progress tracking.

The app currently uses mock data only. It is structured so Supabase persistence and AI tutor integrations can be added later without rewriting the UI.

## Screenshots

<table>
  <tr>
    <td>
      <strong>Landing Page</strong><br />
      <img src="public/screenshots/landing.png" alt="DeutschFlow AI landing page" />
    </td>
    <td>
      <strong>Dashboard</strong><br />
      <img src="public/screenshots/dashboard.png" alt="DeutschFlow AI dashboard" />
    </td>
  </tr>
  <tr>
    <td>
      <strong>Lesson Reader</strong><br />
      <img src="public/screenshots/lesson-reader.png" alt="Lesson reader with German text and pronunciation controls" />
    </td>
    <td>
      <strong>Connectors</strong><br />
      <img src="public/screenshots/connectors.png" alt="German connectors learning section" />
    </td>
  </tr>
  <tr>
    <td>
      <strong>Conversation Practice</strong><br />
      <img src="public/screenshots/conversation.png" alt="Podcast-style German conversation practice" />
    </td>
    <td>
      <strong>Quiz</strong><br />
      <img src="public/screenshots/quiz.png" alt="German quiz with listening and scoring" />
    </td>
  </tr>
</table>

## Features

- Mobile-first clean SaaS-style UI
- Desktop sidebar navigation
- Mobile bottom navigation
- Real-life lesson scenarios from A1 to B2
- Sentence-by-sentence German lesson reader
- English translation toggles per sentence
- Word and phrase meaning chips
- Browser-based German pronunciation audio
- Slow and normal sentence playback
- Full lesson audio playback
- Pronunciation practice checklist
- Podcast-style conversation practice
- Vocabulary review with example audio
- Flashcards with spaced-review labels
- German connectors section with word-order rules
- Multiple quiz types:
  - Multiple choice
  - Fill in the blank
  - Translation
  - Best reply
  - Listening choice
  - Dictation
- Final quiz scoring after all answers are complete
- XP, streak, badges, weak areas, and progress mock UI
- Mock AI tutor chat ready for future API integration

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Landing page with product overview and demo preview |
| `/dashboard` | Daily mission, streak, XP, badges, weak areas, and recommended practice |
| `/lessons` | Filterable lesson library by level and category |
| `/lessons/[id]` | Interactive lesson reader with pronunciation and grammar notes |
| `/conversation` | Podcast-style question-and-answer conversation practice |
| `/vocabulary` | Saved words, meanings, examples, pronunciation, and review status |
| `/connectors` | German connectors like `und`, `aber`, `weil`, `dass`, `deshalb`, and word-order rules |
| `/flashcards` | German word flashcards with audio and review difficulty |
| `/quiz` | Mixed quiz with final scoring and explanations |
| `/tutor` | Mock AI tutor chat UI |
| `/progress` | XP, CEFR path, skills, scenario mastery, and learning loop |

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Lucide React icons
- Mock data only for now
- Browser `speechSynthesis` for free German pronunciation audio

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```bash
http://localhost:3000
```

Build for production:

```bash
npm run build
```

Run lint:

```bash
npm run lint
```

## Project Structure

```text
src/
  app/
    connectors/
    conversation/
    dashboard/
    flashcards/
    lessons/
    progress/
    quiz/
    tutor/
    vocabulary/
  components/
    AudioButton.tsx
    ConnectorExplorer.tsx
    ConversationPlayer.tsx
    Flashcard.tsx
    LessonCard.tsx
    LessonLibrary.tsx
    LessonSentenceBlock.tsx
    PronunciationPractice.tsx
    QuizCard.tsx
    TutorChatMock.tsx
  data/
    connectors.ts
    conversations.ts
    lessons.ts
    quiz.ts
  lib/
    speech.ts
    utils.ts
public/
  screenshots/
```

## Current Data Model

The app uses mock TypeScript data files:

- `src/data/lessons.ts`
- `src/data/connectors.ts`
- `src/data/conversations.ts`
- `src/data/quiz.ts`

Each lesson includes German sentences, English translations, word-level translations, vocabulary, grammar notes, culture/context notes, rewards, and quiz questions.

## Pronunciation

The app uses the browser's built-in `speechSynthesis` API for German pronunciation. This keeps the app free and API-free for now.

Notes:

- Audio quality depends on the user's browser and operating system voices.
- `src/lib/speech.ts` warms and caches German voices to reduce playback delay.
- A future production version can replace browser TTS with cached generated audio files or streaming TTS.

## What Is Mocked Right Now

- Authentication
- Database persistence
- Saved word state
- Lesson completion
- Real streak history
- Real quiz attempt history
- Real AI tutor responses
- Real speech scoring

## Roadmap

- Add Supabase for users, saved words, progress, quiz attempts, streaks, and review schedules
- Add real AI tutor responses for corrections, grammar explanations, and roleplay
- Add high-quality German audio generation and caching
- Add microphone recording and replay
- Add pronunciation scoring
- Add spaced repetition scheduling
- Add personalized weak-area recommendations from real learner mistakes
- Add deployment configuration

## Status

DeutschFlow AI is currently a functional mock product prototype with complete navigation, lesson content, interactive practice surfaces, screenshots, and production build support.
