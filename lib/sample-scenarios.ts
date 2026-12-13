import type { IncidentCategory, PreferredLanguage } from "@/types/crisis";

export interface SampleScenario {
  id: string;
  title: string;
  category: IncidentCategory;
  language: PreferredLanguage;
  summaryHint: string;
  description: string;
}

export const SAMPLE_SCENARIOS: readonly SampleScenario[] = [
  {
    id: "flood-school-children",
    title: "Flash Flood Near School",
    category: "Flood / Natural Disaster",
    language: "en",
    summaryHint: "Rising water, blocked roads, children stranded",
    description:
      "Fwd from ward group: Heavy rain since 5 AM near Riverside Primary School, water already waist-deep on the approach road and still rising. Teacher messaged that about 18 children and 3 staff are on the 1st floor waiting, main bridge road is blocked by a fallen tree. Nobody sure if boats or rescue team have left yet. Please help coordinate.",
  },
  {
    id: "highway-road-accident",
    title: "Highway Multi-Vehicle Collision",
    category: "Road Accident",
    language: "en",
    summaryHint: "Scattered witness notes near NH-48 toll",
    description:
      "Witness call notes: Two cars and a delivery van collided ~2 km past the highway toll plaza heading south. One driver appears conscious but pinned inside front seat, another passenger sitting on divider bleeding from forehead. Traffic jammed for 1 km behind, onlookers crowding the lane. Someone said ambulance was dialed 10 mins ago, not confirmed.",
  },
  {
    id: "medical-chest-pain-hi",
    title: "गंभीर चिकित्सा आपातकाल (सीने में दर्द)",
    category: "Medical Emergency",
    language: "hi",
    summaryHint: "बुजुर्ग व्यक्ति को सीने में तेज दर्द और सांस की तकलीफ",
    description:
      "मोहल्ले से संदेश: मेरे 68 वर्षीय पिताजी को पिछले 20 मिनट से सीने के बीच में तेज दर्द और पसीना आ रहा है, सांस लेने में भी तकलीफ हो रही है। घर मुख्य बाजार की गली नंबर 4 के पास है, बाहर संकरी सड़क पर ट्रैफिक लगा है। परिवार घबराया हुआ है और समझ नहीं आ रहा कि एम्बुलेंस आने तक क्या करें।",
  },
  {
    id: "missing-elderly-transit",
    title: "Missing Elderly Near Transit Hub",
    category: "Missing Person",
    language: "en",
    summaryHint: "Elderly person separated in evening crowd",
    description:
      "Family alert: My 74-year-old grandfather Rameshwar (wearing a light blue kurta and grey cap) got separated from us near Platform 3 exit / bus stand gate around 6:15 PM. He has mild memory confusion and does not carry a mobile phone. We checked the nearby tea stalls and waiting hall for 30 minutes without luck.",
  },
  {
    id: "food-shortage-flood-village-hi",
    title: "बाढ़ प्रभावित क्षेत्र में भोजन व पानी की कमी",
    category: "Food Shortage",
    language: "hi",
    summaryHint: "40 परिवारों के लिए राशन और साफ पानी की कमी",
    description:
      "पंचायत स्वयंसेवक रिपोर्ट: नदी का पानी भरने से निचले टोले के लगभग 40 परिवार पिछले दो दिनों से स्कूल परिसर में रुके हैं। बच्चों और बुजुर्गों के लिए पीने का साफ पानी, सूखा राशन और दूध लगभग खत्म हो गया है। कच्ची सड़क टूटने से वाहन अंदर नहीं आ पा रहे हैं, पैदल पुल अभी चालू है।",
  },
  {
    id: "live-wire-gas-market",
    title: "Live Wire & Gas Smell Near Market",
    category: "Public Safety Threat",
    language: "en",
    summaryHint: "Sparking power line & strong LPG odor",
    description:
      "Urgent shopkeeper alert: An overhead electric cable snapped after a truck clipped the pole outside Vegetable Market Gate 2. The wire is sparking on wet pavement right next to two roadside stalls that have LPG cylinders, and people nearby report a strong gas smell. Shoppers are still walking close to take videos.",
  },
] as const;
