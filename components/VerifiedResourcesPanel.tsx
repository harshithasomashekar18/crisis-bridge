"use client";

import { ExternalLink, PhoneCall, ShieldCheck } from "lucide-react";
import type { VerifiedResource } from "@/types/crisis";

interface VerifiedResourcesPanelProps {
  resources: VerifiedResource[];
}

export function VerifiedResourcesPanel({
  resources,
}: VerifiedResourcesPanelProps) {
  return (
    <section
      aria-labelledby="verified-resources-heading"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <ShieldCheck
            className="h-4 w-4 text-emerald-700"
            aria-hidden="true"
          />
          <h3
            id="verified-resources-heading"
            className="text-sm font-semibold text-slate-900"
          >
            Verified Official Emergency Services
          </h3>
        </div>
        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
          Deterministic Government Registry
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {resources.map((resource) => (
          <article
            key={resource.id}
            className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/60 p-4"
          >
            <div>
              <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-100 px-2 py-0.5 text-[10px] font-bold tracking-wide text-emerald-900">
                  <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                  {resource.verificationStatus}
                </span>
                <span className="text-[11px] text-slate-500">
                  Last checked: {resource.lastChecked}
                </span>
              </div>

              <h4 className="text-sm font-semibold text-slate-900">
                {resource.name}
              </h4>
              <p className="mt-0.5 text-xs text-slate-600">
                {resource.category}
              </p>

              <dl className="mt-3 space-y-1 text-xs text-slate-700">
                <div className="flex gap-1.5">
                  <dt className="font-semibold text-slate-600">Coverage:</dt>
                  <dd>{resource.serviceArea}</dd>
                </div>
                <div className="flex gap-1.5">
                  <dt className="font-semibold text-slate-600">Source:</dt>
                  <dd>{resource.sourceOrganization}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3">
              <a
                href={`tel:${resource.contactNumber}`}
                className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call {resource.contactNumber}</span>
              </a>

              <a
                href={resource.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 underline decoration-slate-300 underline-offset-2 hover:text-slate-950"
              >
                <span>Official Portal</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
