"use client";

import {
  AlertTriangle,
  CheckCircle2,
  Compass,
  ExternalLink,
  Hospital,
  MapPin,
  MapPinOff,
  Shield,
} from "lucide-react";
import type { LocationStatus } from "@/types/crisis";

interface LocationMapPanelProps {
  locationStatus: LocationStatus;
}

export function LocationMapPanel({ locationStatus }: LocationMapPanelProps) {
  const extractedLocation = locationStatus.extractedLocation?.trim() || null;

  if (!extractedLocation) {
    return (
      <section
        aria-labelledby="location-map-heading"
        className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <MapPinOff
              className="h-4 w-4 text-slate-600"
              aria-hidden="true"
            />
            <h3
              id="location-map-heading"
              className="text-sm font-semibold text-slate-900"
            >
              Location &amp; Map Intelligence
            </h3>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-rose-900">
            LOCATION UNKNOWN / NOT PROVIDED
          </span>
        </div>

        <div className="mt-4 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4">
          <p className="text-sm font-semibold text-slate-900">
            Location Unknown / Not Provided
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-700">
            {locationStatus.note}
          </p>
          <p className="mt-2 text-xs text-slate-600">
            No coordinates or map pin have been guessed. Ask the reporter for a
            specific street address, nearby landmark, village/ward name, or PIN
            code before dispatching responders.
          </p>
        </div>
      </section>
    );
  }

  const encodedLocation = encodeURIComponent(extractedLocation);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedLocation}`;
  const nearestHospitalsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`hospital near ${extractedLocation}`)}`;
  const nearestPoliceUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`police station near ${extractedLocation}`)}`;
  const osmSearchUrl = `https://www.openstreetmap.org/search?query=${encodedLocation}`;
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodedLocation}&output=embed`;

  return (
    <section
      aria-labelledby="location-map-heading"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-slate-800" aria-hidden="true" />
          <h3
            id="location-map-heading"
            className="text-sm font-semibold text-slate-900"
          >
            Location &amp; Map Intelligence
          </h3>
        </div>

        {locationStatus.isConfirmed ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-emerald-900">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            CONFIRMED LOCATION
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-amber-950">
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            USER-REPORTED LOCATION (UNVERIFIED BY GPS)
          </span>
        )}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="space-y-3 lg:col-span-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Extracted Location Reference
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-950">
              {extractedLocation}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
              {locationStatus.note}
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
            <p className="font-semibold text-slate-900">
              No Live GPS Telemetry
            </p>
            <p className="mt-0.5 leading-relaxed">
              This map preview uses only the text reference reported above.
              Always confirm exact landmarks with the caller before dispatch.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between gap-2 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Open Location in Google Maps
              </span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={nearestHospitalsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              <span className="inline-flex items-center gap-2">
                <Hospital
                  className="h-3.5 w-3.5 text-red-700"
                  aria-hidden="true"
                />
                Find Nearest Hospitals on Google Maps
              </span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={nearestPoliceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              <span className="inline-flex items-center gap-2">
                <Shield
                  className="h-3.5 w-3.5 text-slate-700"
                  aria-hidden="true"
                />
                Find Nearest Police Station on Google Maps
              </span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={osmSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              <span className="inline-flex items-center gap-2">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                Search Location on OpenStreetMap
              </span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100 lg:col-span-3">
          <div className="border-b border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] font-medium text-slate-600">
            Zero-Key Map Search Preview ({extractedLocation})
          </div>
          <iframe
            title={`Map search preview for ${extractedLocation}`}
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-72 w-full border-0 lg:h-full lg:min-h-72"
          />
        </div>
      </div>
    </section>
  );
}
