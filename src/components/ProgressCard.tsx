import type { ReactNode } from "react";

type ProgressCardProps = {
  title: string;
  value: string;
  detail: string;
  icon?: ReactNode;
};

export function ProgressCard({ title, value, detail, icon }: ProgressCardProps) {
  return (
    <div className="rounded-lg border border-slate-100 bg-white p-5 shadow-soft">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        {icon ? <span className="text-brand-600">{icon}</span> : null}
      </div>
      <p className="text-2xl font-bold text-slate-950">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{detail}</p>
    </div>
  );
}
