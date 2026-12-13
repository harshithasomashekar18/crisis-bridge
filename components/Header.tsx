"use client";

import { PhoneCall, ShieldAlert } from "lucide-react";
import { UI_COPY } from "@/lib/ui-copy";
import type { PreferredLanguage } from "@/types/crisis";

interface HeaderProps {
  language: PreferredLanguage;
}

export function Header({ language }: HeaderProps) {
  const copy = UI_COPY[language];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950 text-white shadow-sm print:static print:bg-white print:text-slate-950">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-600/90 text-white ring-1 ring-red-400/40">
            <ShieldAlert className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-semibold tracking-tight sm:text-lg">
                LIFEBridge AI
              </h1>
              <span className="hidden rounded border border-slate-700 bg-slate-900 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider text-slate-300 sm:inline-block">
                Emergency Intelligence
              </span>
            </div>
            <p className="text-xs text-slate-300 sm:text-sm print:text-slate-600">
              {copy.headerSubtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="hidden rounded-md border border-emerald-500/30 bg-emerald-950/60 px-2.5 py-1 text-xs font-medium text-emerald-300 md:inline-flex">
            Anti-Hallucination Grounded
          </span>
          <a
            href="tel:112"
            className="inline-flex items-center gap-1.5 rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
          >
            <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.officialBadge}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
