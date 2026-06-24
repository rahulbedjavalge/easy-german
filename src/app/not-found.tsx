import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-screen max-w-2xl place-items-center px-4 text-center">
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-brand-700">404</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950">Lesson not found</h1>
        <p className="mt-3 text-slate-600">The lesson may have moved or does not exist in the mock data.</p>
        <Link href="/lessons" className="mt-6 inline-flex rounded-lg bg-brand-600 px-5 py-3 text-sm font-bold text-white">
          Back to lessons
        </Link>
      </div>
    </div>
  );
}
