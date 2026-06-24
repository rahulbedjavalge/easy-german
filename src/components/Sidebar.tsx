import Link from "next/link";
import {
  BarChart3,
  BookOpenText,
  BrainCircuit,
  CircleGauge,
  GitBranch,
  Home,
  Layers3,
  MessageCircle,
  Radio,
  Sparkles,
  Trophy
} from "lucide-react";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/dashboard", label: "Dashboard", icon: CircleGauge },
  { href: "/lessons", label: "Lessons", icon: BookOpenText },
  { href: "/conversation", label: "Conversation", icon: Radio },
  { href: "/vocabulary", label: "Vocabulary", icon: Layers3 },
  { href: "/connectors", label: "Connectors", icon: GitBranch },
  { href: "/flashcards", label: "Flashcards", icon: BrainCircuit },
  { href: "/quiz", label: "Quiz", icon: Trophy },
  { href: "/tutor", label: "Tutor", icon: MessageCircle },
  { href: "/progress", label: "Progress", icon: BarChart3 }
];

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-slate-100 bg-white px-5 py-6 lg:block">
      <Link href="/" className="mb-10 flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-600 text-white shadow-sm">
          <Sparkles size={20} />
        </span>
        <div>
          <p className="text-base font-bold text-slate-950">DeutschFlow AI</p>
          <p className="text-xs text-slate-500">German for real life</p>
        </div>
      </Link>
      <nav className="space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-brand-50 hover:text-brand-700"
          >
            <item.icon size={18} />
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
