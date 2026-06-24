"use client";

import { useMemo, useState } from "react";
import { AlertCircle, ListFilter } from "lucide-react";
import { AudioButton } from "@/components/AudioButton";
import {
  connectorGroups,
  connectorLevels,
  connectors,
  type ConnectorGroup,
  type ConnectorLevel
} from "@/data/connectors";

const groupStyles: Record<ConnectorGroup, string> = {
  Coordinating: "bg-brand-50 text-brand-700",
  Subordinating: "bg-amber-50 text-amber-700",
  Adverbial: "bg-sky-50 text-sky-700",
  "Two-part": "bg-slate-100 text-slate-700"
};

export function ConnectorExplorer() {
  const [activeLevel, setActiveLevel] = useState<ConnectorLevel | "All">("All");
  const [activeGroup, setActiveGroup] = useState<ConnectorGroup | "All">("All");

  const filteredConnectors = useMemo(
    () =>
      connectors.filter((connector) => {
        const levelMatches = activeLevel === "All" || connector.level === activeLevel;
        const groupMatches = activeGroup === "All" || connector.group === activeGroup;
        return levelMatches && groupMatches;
      }),
    [activeGroup, activeLevel]
  );

  return (
    <div>
      <div className="mb-6 rounded-lg border border-slate-100 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-700">
          <ListFilter size={16} className="text-brand-600" />
          Filter connectors
        </div>
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {connectorLevels.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setActiveLevel(level)}
                className={`rounded-lg px-3 py-2 text-sm font-bold transition ${
                  activeLevel === level ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-700 hover:bg-brand-100"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {(["All", ...connectorGroups] as Array<ConnectorGroup | "All">).map((group) => (
              <button
                key={group}
                type="button"
                onClick={() => setActiveGroup(group)}
                className={`rounded-lg border px-3 py-2 text-sm font-semibold transition ${
                  activeGroup === group
                    ? "border-slate-950 bg-slate-950 text-white"
                    : "border-slate-200 text-slate-600 hover:border-brand-300 hover:bg-brand-50"
                }`}
              >
                {group}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mb-5 rounded-lg border border-slate-100 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">
        Showing {filteredConnectors.length} of {connectors.length} connectors
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {filteredConnectors.map((connector) => (
          <article key={connector.id} className="rounded-lg border border-slate-100 bg-white p-5 shadow-soft">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-2xl font-bold text-slate-950">{connector.german}</h2>
                  <AudioButton text={connector.german.replaceAll("...", " ")} label={`Listen to ${connector.german}`} compact />
                </div>
                <p className="mt-1 text-sm font-semibold text-slate-500">{connector.english}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-md bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-700">{connector.level}</span>
                <span className={`rounded-md px-2.5 py-1 text-xs font-bold ${groupStyles[connector.group]}`}>{connector.group}</span>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Use when</p>
                <p className="mt-2 text-sm leading-6 text-slate-700">{connector.useWhen}</p>
              </div>
              <div className="rounded-lg bg-brand-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-brand-700">Word order</p>
                <p className="mt-2 text-sm leading-6 text-brand-900">{connector.wordOrder}</p>
              </div>
            </div>

            <div className="mt-4 rounded-lg border border-slate-100 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Pattern</p>
              <p className="mt-2 font-semibold text-slate-950">{connector.pattern}</p>
            </div>

            <div className="mt-4 space-y-3">
              {connector.examples.map((example) => (
                <div key={example.german} className="rounded-lg border border-slate-100 p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <p className="font-semibold leading-7 text-slate-950">{example.german}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-500">{example.english}</p>
                    </div>
                    <AudioButton text={example.german} label="Listen to example" compact />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex gap-2 rounded-lg bg-amber-50 p-4">
              <AlertCircle className="mt-0.5 shrink-0 text-amber-600" size={18} />
              <p className="text-sm leading-6 text-amber-900">{connector.commonMistake}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
