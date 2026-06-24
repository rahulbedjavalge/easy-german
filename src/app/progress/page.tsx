import { BarChart3, BookCheck, Flame, Gem, Layers3, Trophy } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ProgressCard } from "@/components/ProgressCard";
import { achievements, dailyPracticeLoop, learnerStats, scenarioMastery, weeklyActivity } from "@/data/lessons";

const skillBreakdown = [
  { skill: "Reading", progress: 76 },
  { skill: "Vocabulary", progress: 69 },
  { skill: "Grammar", progress: 58 },
  { skill: "Speaking prep", progress: 51 }
] as const;

const levelPath = [
  { level: "A1", label: "Survival phrases", complete: true },
  { level: "A2", label: "Daily confidence", complete: true },
  { level: "B1", label: "Work and offices", complete: false },
  { level: "B2", label: "Formal German", complete: false }
] as const;

export default function ProgressPage() {
  const maxXp = Math.max(...weeklyActivity.map((item) => item.xp));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Progress"
        title="Your German momentum"
        description="Track XP, completed lessons, words learned, current level, weekly activity, badges, and scenario mastery."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <ProgressCard title="Lessons completed" value={String(learnerStats.lessonsCompleted)} detail="4 real-life scenarios this week" icon={<BookCheck size={20} />} />
        <ProgressCard title="Words learned" value={String(learnerStats.wordsLearned)} detail={`${learnerStats.reviewDue} ready for review`} icon={<Layers3 size={20} />} />
        <ProgressCard title="Current level" value={learnerStats.currentLevel} detail={`${learnerStats.levelProgress}% toward B1`} icon={<Gem size={20} />} />
        <ProgressCard title="Streak" value={`${learnerStats.streakDays} days`} detail={`${learnerStats.missedDaysThisWeek} missed day this week`} icon={<Flame size={20} />} />
      </div>

      <section className="mt-8 rounded-lg border border-slate-100 bg-white p-6 shadow-soft">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-950">Weekly XP</h2>
            <p className="mt-1 text-sm text-slate-500">XP grows from lessons, quizzes, flashcard reviews, listening practice, and daily consistency.</p>
          </div>
          <BarChart3 className="text-brand-600" />
        </div>
        <div className="flex h-60 items-end gap-3 rounded-lg bg-slate-50 p-4">
          {weeklyActivity.map((item) => (
            <div key={item.day} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex w-full items-end rounded-t-md bg-brand-100" style={{ height: `${Math.max(18, (item.xp / maxXp) * 100)}%` }}>
                <div className="w-full rounded-t-md bg-brand-600" style={{ height: "100%" }} />
              </div>
              <span className="text-xs font-semibold text-slate-500">{item.day}</span>
              <span className="text-[11px] font-bold text-brand-700">{item.xp}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg border border-slate-100 bg-white p-6 shadow-soft">
          <div className="mb-5 flex items-center gap-2">
            <Trophy className="text-brand-600" size={20} />
            <h2 className="text-xl font-bold text-slate-950">Badges</h2>
          </div>
          <div className="space-y-4">
            {achievements.map((achievement) => (
              <div key={achievement.title} className="rounded-lg border border-slate-100 p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-slate-950">{achievement.title}</p>
                    <p className="mt-1 text-sm text-slate-500">{achievement.detail}</p>
                  </div>
                  <span className="rounded-md bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-700">{achievement.status}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-brand-600" style={{ width: `${achievement.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-slate-100 bg-white p-6 shadow-soft">
          <div className="mb-5 flex items-center gap-2">
            <Gem className="text-brand-600" size={20} />
            <h2 className="text-xl font-bold text-slate-950">CEFR path</h2>
          </div>
          <div className="space-y-4">
            {levelPath.map((item) => (
              <div key={item.level} className="flex items-center gap-4 rounded-lg border border-slate-100 p-4">
                <span className={`grid h-11 w-11 place-items-center rounded-lg text-sm font-black ${item.complete ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-500"}`}>
                  {item.level}
                </span>
                <div>
                  <p className="font-bold text-slate-950">{item.label}</p>
                  <p className="text-sm text-slate-500">{item.complete ? "Active foundation complete" : "Unlocked through more scenario mastery"}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg border border-slate-100 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-bold text-slate-950">Skill breakdown</h2>
          <div className="mt-5 space-y-4">
            {skillBreakdown.map((skill) => (
              <div key={skill.skill}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-bold text-slate-700">{skill.skill}</span>
                  <span className="font-semibold text-slate-500">{skill.progress}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-brand-600" style={{ width: `${skill.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-slate-100 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-bold text-slate-950">Scenario mastery</h2>
          <div className="mt-5 space-y-4">
            {scenarioMastery.map((scenario) => (
              <div key={scenario.scenario}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-bold text-slate-700">{scenario.scenario}</span>
                  <span className="font-semibold text-slate-500">{scenario.level} | {scenario.progress}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-brand-600" style={{ width: `${scenario.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="mt-8 rounded-lg border border-brand-100 bg-brand-50 p-6">
        <h2 className="text-xl font-bold text-brand-900">How scoring and streaks work</h2>
        <p className="mt-2 leading-7 text-brand-900">
          Lessons give base XP, quizzes add score-based XP after finishing, and scenario mastery rises when quiz accuracy, listening practice, and word review improve. {learnerStats.streakRule}
        </p>
      </section>

      <section className="mt-8 rounded-lg border border-slate-100 bg-white p-6 shadow-soft">
        <h2 className="text-xl font-bold text-slate-950">Why this helps people learn faster</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-5">
          {dailyPracticeLoop.map((step, index) => (
            <div key={step.title} className="rounded-lg border border-slate-100 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-brand-700">Step {index + 1}</p>
              <p className="mt-2 font-bold text-slate-950">{step.title}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
