import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  CalendarCheck,
  Flame,
  Gem,
  Layers3,
  Sparkles,
  Trophy,
  Zap
} from "lucide-react";
import { LessonCard } from "@/components/LessonCard";
import { PageHeader } from "@/components/PageHeader";
import { ProgressCard } from "@/components/ProgressCard";
import { achievements, dailyPracticeLoop, learnerStats, lessons, savedWords, scenarioMastery, weakAreas } from "@/data/lessons";

export default function DashboardPage() {
  const dailyLesson = lessons[4];
  const recommendedLesson = lessons[11];
  const weeklyPercent = Math.round((learnerStats.weeklyGoalXp / learnerStats.weeklyGoalTarget) * 100);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Dashboard"
        title="Welcome back"
        description="Today is about listening first, repeating out loud, finishing one real-life scenario, and reviewing words before they fade."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <ProgressCard title="Streak" value={`${learnerStats.streakDays} days`} detail="Miss a day and it resets" icon={<Flame size={20} />} />
        <ProgressCard title="XP" value={learnerStats.xp.toLocaleString()} detail={`${learnerStats.weeklyGoalXp}/${learnerStats.weeklyGoalTarget} weekly XP`} icon={<Trophy size={20} />} />
        <ProgressCard title="Words learned" value={String(savedWords.length)} detail={`${learnerStats.reviewDue} words due today`} icon={<Layers3 size={20} />} />
        <ProgressCard title="Level progress" value={`${learnerStats.currentLevel} | ${learnerStats.levelProgress}%`} detail="Next: B1 workplace confidence" icon={<Gem size={20} />} />
      </div>

      <section className="mt-8 rounded-lg border border-brand-100 bg-brand-50 p-6 shadow-soft">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-brand-700">
              <Sparkles size={16} />
              Today&apos;s mission
            </p>
            <h2 className="mt-3 text-2xl font-bold text-slate-950">{dailyLesson.title}</h2>
            <p className="mt-3 leading-7 text-slate-700">{dailyLesson.scenarioWhy}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-md bg-white px-3 py-2 text-sm font-bold text-brand-700">{dailyLesson.reward.xp} XP</span>
              <span className="rounded-md bg-white px-3 py-2 text-sm font-bold text-brand-700">{dailyLesson.reward.badge}</span>
              <span className="rounded-md bg-white px-3 py-2 text-sm font-bold text-brand-700">{dailyLesson.reward.practiceCredit}</span>
            </div>
          </div>
          <div>
            <div className="mb-3 flex items-center justify-between text-sm font-semibold text-brand-900">
              <span>Weekly XP goal</span>
              <span>{weeklyPercent}%</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-white">
              <div className="h-full rounded-full bg-brand-600" style={{ width: `${weeklyPercent}%` }} />
            </div>
            <Link href={`/lessons/${dailyLesson.id}`} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-bold text-white">
              Continue learning <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <LessonCard lesson={recommendedLesson} />
        <section className="rounded-lg border border-slate-100 bg-white p-6 shadow-soft">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-brand-700">Game loop</p>
              <h2 className="mt-1 text-xl font-bold text-slate-950">What to do next</h2>
            </div>
            <Zap className="text-brand-600" size={22} />
          </div>
          <div className="space-y-3">
            {[
              { icon: BookOpenCheck, title: "Listen before reading", detail: "Train your ear before the English appears." },
              { icon: Layers3, title: "Review 18 words", detail: "Hard words come back sooner in the review loop." },
              { icon: Flame, title: "Complete today", detail: learnerStats.streakRule }
            ].map((item) => (
              <div key={item.title} className="flex gap-3 rounded-lg border border-slate-100 p-4">
                <item.icon className="mt-0.5 shrink-0 text-brand-600" size={19} />
                <div>
                  <p className="font-bold text-slate-950">{item.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="mt-8 rounded-lg border border-slate-100 bg-white p-6 shadow-soft">
        <div className="mb-5 flex items-center gap-2">
          <Zap className="text-brand-600" size={20} />
          <h2 className="text-xl font-bold text-slate-950">Fast learning loop</h2>
        </div>
        <div className="grid gap-3 md:grid-cols-5">
          {dailyPracticeLoop.map((step, index) => (
            <div key={step.title} className="rounded-lg border border-slate-100 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-brand-700">Step {index + 1}</p>
              <p className="mt-2 font-bold text-slate-950">{step.title}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg border border-slate-100 bg-white p-6 shadow-soft">
          <div className="mb-5 flex items-center gap-2">
            <CalendarCheck className="text-brand-600" size={20} />
            <h2 className="text-xl font-bold text-slate-950">Achievements</h2>
          </div>
          <div className="space-y-4">
            {achievements.map((achievement) => (
              <div key={achievement.title}>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-slate-950">{achievement.title}</p>
                    <p className="text-sm text-slate-500">{achievement.detail}</p>
                  </div>
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">{achievement.status}</span>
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
            <h2 className="text-xl font-bold text-slate-950">Scenario mastery</h2>
          </div>
          <div className="space-y-4">
            {scenarioMastery.slice(0, 4).map((scenario) => (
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

      <section className="mt-8 rounded-lg border border-slate-100 bg-white p-6 shadow-soft">
        <h2 className="text-xl font-bold text-slate-950">Weak areas to fix next</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {weakAreas.map((area) => (
            <div key={area.title} className="rounded-lg border border-slate-100 bg-slate-50 p-4">
              <p className="font-bold text-slate-950">{area.title}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{area.detail}</p>
              <p className="mt-3 text-sm font-bold text-brand-700">{area.action}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
