import type {
  IncidentCategory,
  UrgencyLevel,
  VerifiedResource,
} from "@/types/crisis";

/**
 * Curated registry of verified official Indian emergency helplines.
 * Gemini never generates or modifies phone numbers or URLs; all contacts
 * come strictly from this deterministic, audited registry.
 */
export const VERIFIED_EMERGENCY_RESOURCES: readonly VerifiedResource[] = [
  {
    id: "erss-112",
    name: "National Emergency Response Support System (ERSS)",
    category: "Unified Emergency (Police, Fire, Medical, Disaster)",
    contactNumber: "112",
    serviceArea: "Pan-India",
    sourceOrganization: "Ministry of Home Affairs, Government of India",
    sourceUrl: "https://112.gov.in/",
    verificationStatus: "VERIFIED",
    lastChecked: "2026-12-13",
  },
  {
    id: "ambulance-108",
    name: "Emergency Medical & Ambulance Service",
    category: "Medical Emergency & Trauma Response",
    contactNumber: "108",
    serviceArea: "Pan-India (State Health Networks)",
    sourceOrganization:
      "National Health Mission, Ministry of Health & Family Welfare",
    sourceUrl: "https://www.nhm.gov.in/",
    verificationStatus: "VERIFIED",
    lastChecked: "2026-12-13",
  },
  {
    id: "fire-101",
    name: "Fire & Rescue Services",
    category: "Fire Outbreak & Technical Rescue",
    contactNumber: "101",
    serviceArea: "Pan-India",
    sourceOrganization: "Ministry of Home Affairs (ERSS / Fire Services)",
    sourceUrl: "https://112.gov.in/",
    verificationStatus: "VERIFIED",
    lastChecked: "2026-12-13",
  },
  {
    id: "ndma-1078",
    name: "NDMA National Disaster Control Room",
    category: "Natural & Man-Made Disasters",
    contactNumber: "1078",
    serviceArea: "Pan-India",
    sourceOrganization: "National Disaster Management Authority (NDMA)",
    sourceUrl: "https://ndma.gov.in/",
    verificationStatus: "VERIFIED",
    lastChecked: "2026-12-13",
  },
  {
    id: "sdma-1070",
    name: "State Disaster Management Control Room",
    category: "State Disaster Relief & Evacuation",
    contactNumber: "1070",
    serviceArea: "State & Union Territory Control Rooms across India",
    sourceOrganization:
      "National & State Disaster Management Authorities (NDMA / SDMA)",
    sourceUrl: "https://ndma.gov.in/",
    verificationStatus: "VERIFIED",
    lastChecked: "2026-12-13",
  },
  {
    id: "childline-1098",
    name: "Childline India (Child Helpline)",
    category: "Child Protection & Missing/Distressed Children",
    contactNumber: "1098",
    serviceArea: "Pan-India",
    sourceOrganization:
      "Ministry of Women and Child Development, Government of India",
    sourceUrl: "https://wcd.gov.in/",
    verificationStatus: "VERIFIED",
    lastChecked: "2026-12-13",
  },
  {
    id: "women-181",
    name: "Women Helpline",
    category: "Women Safety & Emergency Distress Support",
    contactNumber: "181",
    serviceArea: "Pan-India",
    sourceOrganization:
      "Ministry of Women and Child Development, Government of India",
    sourceUrl: "https://wcd.gov.in/",
    verificationStatus: "VERIFIED",
    lastChecked: "2026-12-13",
  },
] as const;

const RESOURCE_BY_ID: ReadonlyMap<string, VerifiedResource> = new Map(
  VERIFIED_EMERGENCY_RESOURCES.map((resource) => [resource.id, resource]),
);

const INCIDENT_RESOURCE_PRIORITY: Record<IncidentCategory, readonly string[]> =
  {
    "Road Accident": ["erss-112", "ambulance-108", "fire-101"],
    "Flood / Natural Disaster": [
      "erss-112",
      "ndma-1078",
      "sdma-1070",
      "ambulance-108",
      "fire-101",
    ],
    "Medical Emergency": ["ambulance-108", "erss-112"],
    "Missing Person": ["erss-112", "childline-1098", "women-181"],
    "Food Shortage": ["sdma-1070", "ndma-1078", "erss-112", "childline-1098"],
    "Public Safety Threat": [
      "erss-112",
      "women-181",
      "childline-1098",
      "fire-101",
    ],
    Other: ["erss-112", "ambulance-108", "ndma-1078"],
  };

/**
 * Deterministically selects verified official emergency resources based on
 * incident category and urgency level.
 */
export function getVerifiedResourcesForIncident(
  category: IncidentCategory,
  urgencyLevel: UrgencyLevel,
): VerifiedResource[] {
  const orderedIds = [...(INCIDENT_RESOURCE_PRIORITY[category] ?? ["erss-112"])];

  // Ensure unified 112 and medical ambulance coverage are always prioritized for high-urgency incidents.
  if (urgencyLevel === "CRITICAL" || urgencyLevel === "HIGH") {
    if (!orderedIds.includes("erss-112")) {
      orderedIds.unshift("erss-112");
    }
    if (!orderedIds.includes("ambulance-108")) {
      orderedIds.push("ambulance-108");
    }
  }

  const seen = new Set<string>();
  const matched: VerifiedResource[] = [];

  for (const id of orderedIds) {
    if (seen.has(id)) continue;
    const resource = RESOURCE_BY_ID.get(id);
    if (resource) {
      seen.add(id);
      matched.push({ ...resource });
    }
  }

  return matched;
}
