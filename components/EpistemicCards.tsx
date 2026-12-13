"use client";

import { Eye, FileCheck2, HelpCircle, Sparkles } from "lucide-react";
import type { CrisisAnalysisResult } from "@/types/crisis";

interface EpistemicCardsProps {
  analysis: CrisisAnalysisResult;
}

interface CardConfig {
  id: string;
  title: string;
  badge: string;
  items: string[];
  emptyMessage: string;
  borderClass: string;
  headerBgClass: string;
  badgeClass: string;
  icon: React.ReactNode;
}

export function EpistemicCards({ analysis }: EpistemicCardsProps) {
  const cards: CardConfig[] = [
    {
      id: "user-reported-facts",
      title: "User-Reported Facts",
      badge: "Direct Reporter Input",
      items: analysis.userReportedFacts,
      emptyMessage: "No explicit written or spoken facts were stated.",
      borderClass: "border-emerald-200",
      headerBgClass: "bg-emerald-50/70",
      badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-200",
      icon: (
        <FileCheck2
          className="h-4 w-4 text-emerald-700"
          aria-hidden="true"
        />
      ),
    },
    {
      id: "ai-extracted-observations",
      title: "AI-Extracted Media Observations",
      badge: "Direct Visual / Audio Evidence",
      items: analysis.aiExtractedObservations,
      emptyMessage:
        "No image or audio observations (no media uploaded or no clear detail detected).",
      borderClass: "border-sky-200",
      headerBgClass: "bg-sky-50/70",
      badgeClass: "bg-sky-100 text-sky-900 border-sky-200",
      icon: <Eye className="h-4 w-4 text-sky-700" aria-hidden="true" />,
    },
    {
      id: "ai-inferences",
      title: "AI Inferences",
      badge: "Unconfirmed AI Interpretation",
      items: analysis.aiInferences,
      emptyMessage: "No tentative inferences generated.",
      borderClass: "border-amber-300",
      headerBgClass: "bg-amber-50/80",
      badgeClass: "bg-amber-100 text-amber-950 border-amber-300",
      icon: (
        <Sparkles className="h-4 w-4 text-amber-700" aria-hidden="true" />
      ),
    },
    {
      id: "unknown-missing-info",
      title: "Unknown / Missing Information",
      badge: "Requires Verification",
      items: analysis.unknownOrMissingInfo,
      emptyMessage: "No critical missing information flagged.",
      borderClass: "border-rose-200",
      headerBgClass: "bg-rose-50/70",
      badgeClass: "bg-rose-100 text-rose-900 border-rose-200",
      icon: (
        <HelpCircle className="h-4 w-4 text-rose-700" aria-hidden="true" />
      ),
    },
  ];

  return (
    <section aria-labelledby="epistemic-grid-heading">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3
          id="epistemic-grid-heading"
          className="text-sm font-semibold text-slate-900"
        >
          Evidence &amp; Provenance Separation
        </h3>
        <span className="text-xs text-slate-500">
          Verified facts kept strictly separate from unconfirmed AI interpretations
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {cards.map((card) => (
          <article
            key={card.id}
            aria-labelledby={card.id}
            className={`flex flex-col overflow-hidden rounded-xl border bg-white shadow-xs ${card.borderClass}`}
          >
            <div
              className={`flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 ${card.borderClass} ${card.headerBgClass}`}
            >
              <div className="flex items-center gap-2">
                {card.icon}
                <h4
                  id={card.id}
                  className="text-sm font-semibold text-slate-900"
                >
                  {card.title}
                </h4>
              </div>
              <span
                className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${card.badgeClass}`}
              >
                {card.badge}
              </span>
            </div>

            <div className="flex-1 p-4">
              {card.items.length > 0 ? (
                <ul className="space-y-2 text-sm text-slate-800">
                  {card.items.map((item, idx) => (
                    <li key={`${card.id}-${idx}`} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400"
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs italic text-slate-500">
                  {card.emptyMessage}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
