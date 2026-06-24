import { GitBranch, Languages, ListChecks, MoveRight } from "lucide-react";
import { ConnectorExplorer } from "@/components/ConnectorExplorer";
import { PageHeader } from "@/components/PageHeader";
import { connectorRules, connectors } from "@/data/connectors";

const quickExamples = [
  {
    title: "No verb movement",
    german: "Ich lerne Deutsch, aber ich spreche langsam.",
    english: "I learn German, but I speak slowly."
  },
  {
    title: "Verb to the end",
    german: "Ich lerne Deutsch, weil ich in Deutschland arbeite.",
    english: "I learn German because I work in Germany."
  },
  {
    title: "Connector first, verb second",
    german: "Ich habe einen Termin. Deshalb lerne ich die Wörter.",
    english: "I have an appointment. Therefore I learn the words."
  }
];

export default function ConnectorsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Connectors"
        title="German connectors and word order"
        description="Learn connectors like und, aber, weil, dass, deshalb, trotzdem, and two-part phrases with examples, pronunciation, and the word-order rule that matters."
      />

      <div className="mb-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-slate-100 bg-white p-5 shadow-sm">
          <GitBranch className="text-brand-600" size={22} />
          <p className="mt-4 text-2xl font-bold text-slate-950">{connectors.length}</p>
          <p className="mt-1 text-sm text-slate-500">practical connectors</p>
        </div>
        <div className="rounded-lg border border-slate-100 bg-white p-5 shadow-sm">
          <Languages className="text-brand-600" size={22} />
          <p className="mt-4 text-2xl font-bold text-slate-950">4</p>
          <p className="mt-1 text-sm text-slate-500">connector families</p>
        </div>
        <div className="rounded-lg border border-slate-100 bg-white p-5 shadow-sm">
          <ListChecks className="text-brand-600" size={22} />
          <p className="mt-4 text-2xl font-bold text-slate-950">3</p>
          <p className="mt-1 text-sm text-slate-500">main word-order patterns</p>
        </div>
      </div>

      <section className="mb-8 rounded-lg border border-brand-100 bg-brand-50 p-6">
        <h2 className="text-xl font-bold text-brand-900">The fast rule</h2>
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {quickExamples.map((example) => (
            <div key={example.title} className="rounded-lg bg-white p-4">
              <p className="text-sm font-bold text-brand-700">{example.title}</p>
              <p className="mt-3 font-semibold leading-7 text-slate-950">{example.german}</p>
              <p className="mt-1 text-sm leading-6 text-slate-500">{example.english}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8 grid gap-4 lg:grid-cols-4">
        {connectorRules.map((rule) => (
          <div key={rule.title} className="rounded-lg border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="font-bold text-slate-950">{rule.title}</h2>
              <MoveRight className="shrink-0 text-brand-600" size={18} />
            </div>
            <p className="text-sm leading-6 text-slate-600">{rule.rule}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {rule.examples.map((example) => (
                <span key={example} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">
                  {example}
                </span>
              ))}
            </div>
          </div>
        ))}
      </section>

      <ConnectorExplorer />
    </div>
  );
}
