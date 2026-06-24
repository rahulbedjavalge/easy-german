import Link from "next/link";
import { BookOpenText, BrainCircuit, CircleGauge, GitBranch, Home, Layers3, Radio } from "lucide-react";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/dashboard", label: "Dash", icon: CircleGauge },
  { href: "/lessons", label: "Lessons", icon: BookOpenText },
  { href: "/conversation", label: "Talk", icon: Radio },
  { href: "/vocabulary", label: "Words", icon: Layers3 },
  { href: "/connectors", label: "Links", icon: GitBranch },
  { href: "/flashcards", label: "Cards", icon: BrainCircuit }
];

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-100 bg-white/95 px-2 pb-2 pt-1 backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-xl grid-cols-7">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-col items-center justify-center gap-1 rounded-lg px-2 py-2 text-[11px] font-medium text-slate-500 transition hover:bg-brand-50 hover:text-brand-700"
          >
            <item.icon size={18} />
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
