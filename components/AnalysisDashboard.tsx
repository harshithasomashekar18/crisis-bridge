"use client";

import { useEffect, useRef } from "react";
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  MapPin,
  Shield,
  Users,
} from "lucide-react";
import { ActionPlanner } from "@/components/ActionPlanner";
import { EpistemicCards } from "@/components/EpistemicCards";
import { LocationMapPanel } from "@/components/LocationMapPanel";
import { ReportModalOrExport } from "@/components/ReportModalOrExport";
import { VerifiedResourcesPanel } from "@/components/VerifiedResourcesPanel";
import { UI_COPY } from "@/lib/ui-copy";
import type {
  CrisisAnalyzeSuccessResponse,
  PreferredLanguage,
  UrgencyLevel,
} from "@/types/crisis";

interface AnalysisDashboardProps {
  language: PreferredLanguage;
  result: CrisisAnalyzeSuccessResponse | null;
}

const URGENCY_BADGE_MAP: Record<
  UrgencyLevel,
  { badgeClass: string; borderClass: string }
> = {
  CRITICAL: {
    badgeClass: "bg-red-600 text-white border-red-700",
    borderClass: "border-t-4 border-t-red-600",
  },
  HIGH: {
    badgeClass: "bg-orange-600 text-white border-orange-700",
    borderClass: "border-t-4 border-t-orange-600",
  },
  MODERATE: {
    badgeClass: "bg-amber-500 text-slate-950 border-amber-600",
    borderClass: "border-t-4 border-t-amber-500",
  },
  LOW: {
    badgeClass: "bg-blue-600 text-white border-blue-700",
    borderClass: "border-t-4 border-t-blue-600",
  },
};

export function AnalysisDashboard({
  language,
  result,
}: AnalysisDashboardProps) {
  const copy = UI_COPY[language];
  const resultsTopRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (result && resultsTopRef.current) {
      resultsTopRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [result]);

  if (!result) {
    return (
      <section
        aria-label="Triage readiness overview"
        className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center sm:p-8"
      >
        <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-700">
          <Activity className="h-5 w-5" aria-hidden="true" />
        </div>
        <h2 className="text-base font-semibold text-slate-900">
          {copy.emptyDashboardTitle}
        </h2>
        <p className="mx-auto mt-1.5 max-w-2xl text-xs leading-relaxed text-slate-600">
          {copy.emptyDashboardBody}
        </p>

        <div className="mx-auto mt-6 grid max-w-3xl grid-cols-1 gap-3 text-left sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <p className="text-xs font-semibold text-slate-900">
              1. User-Reported Facts
            </p>
            <p className="mt-1 text-[11px] text-slate-600">
              Exact details stated by witnesses or callers.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <p className="text-xs font-semibold text-slate-900">
              2. Media Observations
            </p>
            <p className="mt-1 text-[11px] text-slate-600">
              Direct photo/audio signals with quality caveats.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <p className="text-xs font-semibold text-slate-900">
              3. AI Inferences
            </p>
            <p className="mt-1 text-[11px] text-slate-600">
              Clearly marked as unconfirmed interpretations.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <p className="text-xs font-semibold text-slate-900">
              4. Unknowns &amp; Helplines
            </p>
            <p className="mt-1 text-[11px] text-slate-600">
              Missing gaps paired with verified .gov.in contacts.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const { analysis, verifiedResources, metadata } = result;
  const urgencyStyle = URGENCY_BADGE_MAP[analysis.urgencyLevel];
  const isLocationConfirmed = analysis.locationStatus.isConfirmed;

  return (
    <div ref={resultsTopRef} className="space-y-5 scroll-mt-4">
      {/* 1. Primary Triage Banner */}
      <section
        aria-label="Emergency Triage Summary"
        className={`rounded-xl border border-slate-200 bg-white p-5 shadow-xs ${urgencyStyle.borderClass}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-bold tracking-wide ${urgencyStyle.badgeClass}`}
            >
              <AlertOctagon className="h-3.5 w-3.5" aria-hidden="true" />
              {analysis.urgencyLevel}
            </span>
            <span className="rounded-md border border-slate-300 bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-800">
              {analysis.incidentCategory}
            </span>
            <span className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600">
              Inputs: {metadata.inputTypes.join(", ")}
            </span>
          </div>

          <span className="text-[11px] text-slate-500">
            Model: {metadata.model} ·{" "}
            {new Date(metadata.analyzedAt).toLocaleTimeString()}
          </span>
        </div>

        <h2 className="mt-3.5 text-base font-bold leading-snug text-slate-900 sm:text-lg">
          {analysis.incidentSummary}
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-200 pt-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                <MapPin className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                Location Status
              </span>
              {isLocationConfirmed ? (
                <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  CONFIRMED
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                  <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                  UNCONFIRMED
                </span>
              )}
            </div>
            <p className="mt-1.5 text-xs font-semibold text-slate-900">
              {analysis.locationStatus.extractedLocation || "Not specified"}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
              {analysis.locationStatus.note}
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
              <Users className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
              People Potentially Affected
            </div>
            <p className="mt-1.5 text-xs font-semibold text-slate-900">
              {analysis.peoplePotentiallyAffected}
            </p>

            {analysis.immediateHazards.length > 0 && (
              <div className="mt-2.5">
                <span className="block text-[10px] font-bold uppercase tracking-wide text-slate-500">
                  Immediate Hazards
                </span>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {analysis.immediateHazards.map((hazard, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 rounded border border-red-200 bg-red-50 px-2 py-0.5 text-[11px] font-medium text-red-900"
                    >
                      <AlertTriangle className="h-3 w-3 shrink-0" aria-hidden="true" />
                      {hazard}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-3.5 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-100/80 px-3 py-2 text-[11px] text-slate-700">
          <Shield className="h-3.5 w-3.5 shrink-0 text-slate-600" aria-hidden="true" />
          <span>{analysis.safetyDisclaimer}</span>
        </div>
      </section>

      {/* 2. Immediate Action Steps First (For Stressed Users) */}
      <ActionPlanner actions={analysis.recommendedActions} />

      {/* 3. Verified Official Emergency Helplines */}
      <VerifiedResourcesPanel resources={verifiedResources} />

      {/* 4. Safety-Verified Location & Map Preview */}
      <LocationMapPanel locationStatus={analysis.locationStatus} />

      {/* 5. Evidence & Provenance Separation (Anti-Hallucination Audit) */}
      <EpistemicCards analysis={analysis} />

      {/* 6. Shareable Incident Report Export */}
      <ReportModalOrExport data={result} />
    </div>
  );
}
