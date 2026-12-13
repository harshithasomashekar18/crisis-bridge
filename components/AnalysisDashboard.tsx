"use client";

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

  if (!result) {
    return (
      <section
        aria-label="Triage readiness overview"
        className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center"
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

  return (
    <div className="space-y-6">
      {/* Top Emergency Triage Header */}
      <section
        aria-labelledby="triage-summary-heading"
        className={`rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 ${urgencyStyle.borderClass}`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-bold tracking-wider ${urgencyStyle.badgeClass}`}
            >
              <AlertOctagon className="h-3.5 w-3.5" aria-hidden="true" />
              {analysis.urgencyLevel}
            </span>
            <span className="rounded-md border border-slate-300 bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-900">
              {analysis.incidentCategory}
            </span>
            <span className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-600">
              Inputs: {metadata.inputTypes.join(" + ")}
            </span>
          </div>

          <span className="text-[11px] text-slate-500">
            Model: {metadata.model} ·{" "}
            {new Date(metadata.analyzedAt).toLocaleTimeString()}
          </span>
        </div>

        <h2
          id="triage-summary-heading"
          className="mt-4 text-base font-semibold text-slate-950 sm:text-lg"
        >
          {analysis.incidentSummary}
        </h2>

        {/* Key triage metadata strip */}
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {/* Location confirmation */}
          <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                <MapPin className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                Location Status
              </span>
              {analysis.locationStatus.isConfirmed ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-900">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  CONFIRMED
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-950">
                  <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                  UNCONFIRMED
                </span>
              )}
            </div>
            <p className="mt-1.5 text-sm font-medium text-slate-900">
              {analysis.locationStatus.extractedLocation ?? "No location provided"}
            </p>
            <p className="mt-0.5 text-xs text-slate-600">
              {analysis.locationStatus.note}
            </p>
          </div>

          {/* People affected + immediate hazards */}
          <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
              <Users className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
              <span>People Potentially Affected</span>
            </div>
            <p className="mt-1.5 text-sm font-medium text-slate-900">
              {analysis.peoplePotentiallyAffected}
            </p>

            <div className="mt-3">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Immediate Hazards
              </span>
              {analysis.immediateHazards.length > 0 ? (
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {analysis.immediateHazards.map((hazard, idx) => (
                    <span
                      key={`hazard-${idx}`}
                      className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2 py-0.5 text-xs font-medium text-red-900"
                    >
                      <AlertTriangle
                        className="h-3 w-3 shrink-0 text-red-600"
                        aria-hidden="true"
                      />
                      {hazard}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-1 text-xs text-slate-500">
                  No specific immediate hazards explicitly identified.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* AI-provided disclaimer inside analysis */}
        <div className="mt-4 flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700">
          <Shield
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-600"
            aria-hidden="true"
          />
          <span>{analysis.safetyDisclaimer}</span>
        </div>
      </section>

      {/* Safety-Compliant Location & Map Intelligence */}
      <LocationMapPanel locationStatus={analysis.locationStatus} />

      {/* 4-Card Epistemic Separation Grid */}
      <EpistemicCards analysis={analysis} />

      {/* Interactive Action Checklist */}
      <ActionPlanner
        key={metadata.analyzedAt}
        actions={analysis.recommendedActions}
      />

      {/* Verified Official Indian Emergency Services */}
      <VerifiedResourcesPanel resources={verifiedResources} />

      {/* Copy & Download Brief */}
      <ReportModalOrExport data={result} />
    </div>
  );
}
