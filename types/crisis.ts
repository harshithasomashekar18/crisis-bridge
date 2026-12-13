export const INCIDENT_CATEGORIES = [
  "Road Accident",
  "Flood / Natural Disaster",
  "Medical Emergency",
  "Missing Person",
  "Food Shortage",
  "Public Safety Threat",
  "Other",
] as const;

export type IncidentCategory = (typeof INCIDENT_CATEGORIES)[number];

export const URGENCY_LEVELS = [
  "CRITICAL",
  "HIGH",
  "MODERATE",
  "LOW",
] as const;

export type UrgencyLevel = (typeof URGENCY_LEVELS)[number];

export const ACTION_PRIORITIES = [
  "IMMEDIATE",
  "SHORT_TERM",
  "FOLLOW_UP",
] as const;

export type ActionPriority = (typeof ACTION_PRIORITIES)[number];

export const SUPPORTED_LANGUAGES = ["auto", "en", "hi", "kn", "ta", "te"] as const;

export type PreferredLanguage = (typeof SUPPORTED_LANGUAGES)[number];


export type MediaInputType = "text" | "image" | "audio";

/**
 * Client-submitted payload structure for crisis triage requests.
 * Submitted via multipart/form-data to POST /api/analyze.
 */
export interface CrisisAnalyzeInput {
  description?: string;
  image?: File | null;
  audio?: File | null;
  language: PreferredLanguage;
}

export interface LocationStatus {
  extractedLocation: string | null;
  isConfirmed: boolean;
  note: string;
}

export interface RecommendedAction {
  stepNumber: number;
  action: string;
  priority: ActionPriority;
  safetyWarning?: string;
}

/**
 * Strict structured output returned by Gemini after server-side validation.
 * Explicitly separates user-reported facts, direct media observations,
 * unconfirmed AI inferences, and missing details.
 */
export interface CrisisAnalysisResult {
  incidentCategory: IncidentCategory;
  urgencyLevel: UrgencyLevel;
  incidentSummary: string;
  userReportedFacts: string[];
  aiExtractedObservations: string[];
  aiInferences: string[];
  unknownOrMissingInfo: string[];
  locationStatus: LocationStatus;
  peoplePotentiallyAffected: string;
  immediateHazards: string[];
  recommendedActions: RecommendedAction[];
  safetyDisclaimer: string;
}

export interface VerifiedResource {
  id: string;
  name: string;
  category: string;
  contactNumber: string;
  serviceArea: string;
  sourceOrganization: string;
  sourceUrl: string;
  verificationStatus: "VERIFIED";
  lastChecked: string;
}

export interface CrisisAnalyzeMetadata {
  language: PreferredLanguage;
  model: string;
  analyzedAt: string;
  inputTypes: MediaInputType[];
}

export interface CrisisAnalyzeSuccessResponse {
  analysis: CrisisAnalysisResult;
  verifiedResources: VerifiedResource[];
  metadata: CrisisAnalyzeMetadata;
}

export interface CrisisAnalyzeErrorResponse {
  error: string;
  code:
    | "INVALID_REQUEST"
    | "EMPTY_INPUT"
    | "UNSUPPORTED_MEDIA_TYPE"
    | "PAYLOAD_TOO_LARGE"
    | "SERVER_CONFIG_ERROR"
    | "RATE_LIMITED"
    | "UPSTREAM_TIMEOUT"
    | "AI_RESPONSE_INVALID"
    | "UPSTREAM_ERROR";
}
