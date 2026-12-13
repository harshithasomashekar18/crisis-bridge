"use client";

import { useState } from "react";
import { AlertTriangle, CheckSquare, ListChecks, Square } from "lucide-react";
import type { ActionPriority, RecommendedAction } from "@/types/crisis";

interface ActionPlannerProps {
  actions: RecommendedAction[];
}

const PRIORITY_STYLES: Record<
  ActionPriority,
  { label: string; badgeClass: string; order: number }
> = {
  IMMEDIATE: {
    label: "IMMEDIATE",
    badgeClass: "border-red-300 bg-red-100 text-red-900",
    order: 0,
  },
  SHORT_TERM: {
    label: "SHORT TERM",
    badgeClass: "border-amber-300 bg-amber-100 text-amber-950",
    order: 1,
  },
  FOLLOW_UP: {
    label: "FOLLOW UP",
    badgeClass: "border-blue-300 bg-blue-100 text-blue-900",
    order: 2,
  },
};

export function ActionPlanner({ actions }: ActionPlannerProps) {
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>(
    {},
  );

  const sortedActions = [...actions].sort((a, b) => {
    const priorityDiff =
      PRIORITY_STYLES[a.priority].order - PRIORITY_STYLES[b.priority].order;
    return priorityDiff !== 0 ? priorityDiff : a.stepNumber - b.stepNumber;
  });

  const completedCount = sortedActions.filter(
    (item) => completedSteps[item.stepNumber],
  ).length;

  function toggleStep(stepNumber: number) {
    setCompletedSteps((prev) => ({
      ...prev,
      [stepNumber]: !prev[stepNumber],
    }));
  }

  return (
    <section
      aria-labelledby="action-planner-heading"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <ListChecks className="h-4 w-4 text-slate-800" aria-hidden="true" />
          <h3
            id="action-planner-heading"
            className="text-sm font-semibold text-slate-900"
          >
            Prioritized Action Checklist
          </h3>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
          {completedCount} / {sortedActions.length} completed
        </span>
      </div>

      <ol className="space-y-3">
        {sortedActions.map((item) => {
          const isChecked = Boolean(completedSteps[item.stepNumber]);
          const priorityStyle = PRIORITY_STYLES[item.priority];

          return (
            <li
              key={item.stepNumber}
              className={`rounded-lg border p-3.5 transition ${
                isChecked
                  ? "border-emerald-200 bg-emerald-50/40"
                  : "border-slate-200 bg-slate-50/50"
              }`}
            >
              <button
                type="button"
                onClick={() => toggleStep(item.stepNumber)}
                aria-pressed={isChecked}
                className="flex w-full items-start gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                <span className="mt-0.5 shrink-0 text-slate-700">
                  {isChecked ? (
                    <CheckSquare
                      className="h-4 w-4 text-emerald-700"
                      aria-hidden="true"
                    />
                  ) : (
                    <Square className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-slate-500">
                      Step {item.stepNumber}
                    </span>
                    <span
                      className={`rounded border px-2 py-0.5 text-[10px] font-bold tracking-wide ${priorityStyle.badgeClass}`}
                    >
                      {priorityStyle.label}
                    </span>
                  </div>

                  <p
                    className={`text-sm leading-relaxed ${
                      isChecked
                        ? "text-slate-500 line-through"
                        : "font-medium text-slate-900"
                    }`}
                  >
                    {item.action}
                  </p>
                </div>
              </button>

              {item.safetyWarning && (
                <div className="mt-2.5 ml-7 flex items-start gap-2 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-950">
                  <AlertTriangle
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold">Safety Warning: </strong>
                    {item.safetyWarning}
                  </span>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
