"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, FlaskConical } from "lucide-react";
import { SAMPLE_SCENARIOS, type SampleScenario } from "@/lib/sample-scenarios";
import { UI_COPY } from "@/lib/ui-copy";
import type { PreferredLanguage } from "@/types/crisis";

interface SampleScenariosProps {
  language: PreferredLanguage;
  activeScenarioId: string | null;
  disabled?: boolean;
  onSelectScenario: (scenario: SampleScenario) => void;
}

export function SampleScenarios({
  language,
  activeScenarioId,
  disabled = false,
  onSelectScenario,
}: SampleScenariosProps) {
  const copy = UI_COPY[language];
  const [isOpen, setIsOpen] = useState(false);

  const activeScenario = SAMPLE_SCENARIOS.find(
    (s) => s.id === activeScenarioId
  );

  return (
    <section
      aria-labelledby="sample-scenarios-heading"
      className="rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden"
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-slate-50 sm:px-5"
      >
        <div className="flex flex-wrap items-center gap-2">
          <FlaskConical
            className="h-4 w-4 text-slate-700"
            aria-hidden="true"
          />
          <h2
            id="sample-scenarios-heading"
            className="text-sm font-semibold text-slate-900"
          >
            {copy.sampleSectionTitle}
          </h2>
          <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-600">
            {copy.sampleTag}
          </span>
          {activeScenario && !isOpen && (
            <span className="rounded bg-blue-50 border border-blue-200 px-2 py-0.5 text-[11px] font-medium text-blue-800">
              {activeScenario.title}
            </span>
          )}
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-slate-600">
          {isOpen ? (
            <>
              Hide <ChevronUp className="h-4 w-4" aria-hidden="true" />
            </>
          ) : (
            <>
              {language === "hi" ? "उदाहरण चुनें" : "Try Sample"}{" "}
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </span>
      </button>

      {isOpen && (
        <div className="border-t border-slate-200 bg-slate-50/50 p-4 sm:p-5">
          <p className="mb-3.5 text-xs text-slate-600">
            {copy.sampleSectionSubtitle}
          </p>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {SAMPLE_SCENARIOS.map((scenario) => {
              const isSelected = activeScenarioId === scenario.id;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    onSelectScenario(scenario);
                    setIsOpen(false);
                  }}
                  aria-pressed={isSelected}
                  className={`group flex flex-col items-start rounded-lg border p-3 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:cursor-not-allowed disabled:opacity-60 ${
                    isSelected
                      ? "border-slate-900 bg-slate-900/5 ring-1 ring-slate-900"
                      : "border-slate-200 bg-white hover:border-slate-400 hover:shadow-xs"
                  }`}
                >
                  <div className="mb-1.5 flex w-full items-center justify-between gap-2">
                    <span className="rounded bg-slate-200/80 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-700">
                      {scenario.category}
                    </span>
                    <span className="rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-700">
                      {scenario.language === "hi" ? "हिंदी" : "EN"}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-slate-900 group-hover:text-slate-950">
                    {scenario.title}
                  </span>
                  <span className="mt-1 line-clamp-2 text-[11px] text-slate-600">
                    {scenario.summaryHint}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

