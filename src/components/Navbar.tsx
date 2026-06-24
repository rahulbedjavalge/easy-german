import Link from "next/link";
import { Sparkles } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur lg:hidden">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold text-slate-950">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-600 text-white">
            <Sparkles size={18} />
          </span>
          DeutschFlow AI
        </Link>
        <Link
          href="/dashboard"
          className="rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-sm"
        >
          Start
        </Link>
      </div>
    </header>
  );
}
