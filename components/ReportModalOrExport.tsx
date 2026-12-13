"use client";

import { useState } from "react";
import { Check, Copy, Download, Eye, FileText, X } from "lucide-react";
import type { CrisisAnalyzeSuccessResponse } from "@/types/crisis";

interface ReportModalOrExportProps {
  data: CrisisAnalyzeSuccessResponse;
}

function formatListSection(title: string, items: string[], emptyText: string) {
  const lines =
    items.length > 0 ? items.map((item) => `- ${item}`) : [`- ${emptyText}`];
  return [title, ...lines].join("\n");
}

export function formatIncidentBriefText(
  data: CrisisAnalyzeSuccessResponse,
): string {
  const { analysis, verifiedResources, metadata } = data;
  const locationLine = analysis.locationStatus.extractedLocation
    ? `${analysis.locationStatus.extractedLocation} (${analysis.locationStatus.isConfirmed ? "CONFIRMED" : "UNCONFIRMED"})`
    : `Not provided (UNCONFIRMED)`;

  const actionsLines = analysis.recommendedActions.map((step) => {
    const warning = step.safetyWarning
      ? `\n  [SAFETY WARNING] ${step.safetyWarning}`
      : "";
    return `${step.stepNumber}. [${step.priority}] ${step.action}${warning}`;
  });

  const resourceLines = verifiedResources.map(
    (res) =>
      `- ${res.name}: ${res.contactNumber} (${res.serviceArea}) | ${res.sourceOrganization} | ${res.sourceUrl} [VERIFIED ${res.lastChecked}]`,
  );

  return [
    "================================================================",
    "LIFEBridge AI — STRUCTURED INCIDENT BRIEF",
    "================================================================",
    `Analyzed At: ${metadata.analyzedAt}`,
    `Language: ${metadata.language.toUpperCase()} | Inputs: ${metadata.inputTypes.join(", ")}`,
    `Category: ${analysis.incidentCategory}`,
    `Urgency Level: ${analysis.urgencyLevel}`,
    `Location Status: ${locationLine}`,
    `Location Note: ${analysis.locationStatus.note}`,
    `People Potentially Affected: ${analysis.peoplePotentiallyAffected}`,
    "",
    "INCIDENT SUMMARY",
    analysis.incidentSummary,
    "",
    formatListSection(
      "IMMEDIATE HAZARDS",
      analysis.immediateHazards,
      "None clearly reported or observed.",
    ),
    "",
    formatListSection(
      "USER-REPORTED FACTS",
      analysis.userReportedFacts,
      "No explicit written/spoken facts reported.",
    ),
    "",
    formatListSection(
      "AI-EXTRACTED MEDIA OBSERVATIONS",
      analysis.aiExtractedObservations,
      "No direct media observations.",
    ),
    "",
    formatListSection(
      "AI INFERENCES (UNCONFIRMED INTERPRETATIONS)",
      analysis.aiInferences,
      "None.",
    ),
    "",
    formatListSection(
      "UNKNOWN / MISSING INFORMATION",
      analysis.unknownOrMissingInfo,
      "None flagged.",
    ),
    "",
    "RECOMMENDED ACTIONS",
    ...actionsLines,
    "",
    "VERIFIED OFFICIAL EMERGENCY RESOURCES",
    ...resourceLines,
    "",
    "SAFETY DISCLAIMER",
    analysis.safetyDisclaimer,
    "LIFEBridge AI assists emergency coordination and does not replace official emergency responders. In immediate danger, call 112.",
  ].join("\n");
}

export function ReportModalOrExport({ data }: ReportModalOrExportProps) {
  const [copied, setCopied] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const reportText = formatIncidentBriefText(data);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(reportText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setIsPreviewOpen(true);
    }
  }

  function handleDownload() {
    const blob = new Blob([reportText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const stamp = data.metadata.analyzedAt.slice(0, 19).replace(/[:T]/g, "-");
    link.href = url;
    link.download = `lifebridge-incident-brief-${stamp}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <section
      aria-labelledby="report-export-heading"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs print:hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <FileText className="h-4 w-4 text-slate-800" aria-hidden="true" />
          <div>
            <h3
              id="report-export-heading"
              className="text-sm font-semibold text-slate-900"
            >
              Smart Incident Brief Export
            </h3>
            <p className="text-xs text-slate-600">
              Share a formatted plain-text brief with dispatchers or relief coordinators.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPreviewOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Preview Brief</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{copied ? "Copied!" : "Copy Report to Clipboard"}</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download Incident Report (.txt)</span>
          </button>
        </div>
      </div>

      {/* Formatted brief inline preview */}
      <pre className="mt-4 max-h-52 overflow-auto rounded-lg border border-slate-200 bg-slate-950 p-3.5 font-mono text-[11px] leading-relaxed text-slate-100">
        {reportText}
      </pre>

      {/* Accessible modal preview */}
      {isPreviewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="brief-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
        >
          <div className="flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
              <h4
                id="brief-modal-title"
                className="text-sm font-semibold text-slate-900"
              >
                Formatted Incident Brief
              </h4>
              <button
                type="button"
                onClick={() => setIsPreviewOpen(false)}
                aria-label="Close report preview"
                className="rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-5">
              <pre className="whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-900">
                {reportText}
              </pre>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{copied ? "Copied!" : "Copy Report to Clipboard"}</span>
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Incident Report (.txt)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
