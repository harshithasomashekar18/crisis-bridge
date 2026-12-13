import type { PreferredLanguage } from "@/types/crisis";

export interface UiCopy {
  headerSubtitle: string;
  officialBadge: string;
  sampleSectionTitle: string;
  sampleSectionSubtitle: string;
  sampleTag: string;
  sampleLoadedBanner: string;
  clearSample: string;
  intakeTitle: string;
  intakeSubtitle: string;
  languageLabel: string;
  descriptionLabel: string;
  descriptionPlaceholder: string;
  imageUploadLabel: string;
  imageUploadHint: string;
  removeImage: string;
  audioSectionLabel: string;
  recordAudio: string;
  stopRecording: string;
  uploadAudio: string;
  clearAudio: string;
  audioHint: string;
  analyzeButton: string;
  analyzingButton: string;
  clearAllButton: string;
  loadingBanner: string;
  retryButton: string;
  emptyDashboardTitle: string;
  emptyDashboardBody: string;
  disclaimerText: string;
}

export const UI_COPY: Record<PreferredLanguage, UiCopy> = {
  en: {
    headerSubtitle: "Turning Real-World Crises into Action",
    officialBadge: "112 Emergency Dispatch",
    sampleSectionTitle: "Sample Crisis Scenarios",
    sampleSectionSubtitle:
      "Load a realistic test scenario to pre-fill the intake form, then run live Gemini AI triage.",
    sampleTag: "SAMPLE SCENARIO",
    sampleLoadedBanner:
      "SAMPLE SCENARIO LOADED — Review or edit the text below and submit to run real Gemini AI analysis.",
    clearSample: "Dismiss label",
    intakeTitle: "Crisis Report Intake",
    intakeSubtitle:
      "Paste scattered messages, witness notes, screenshots, or voice recordings.",
    languageLabel: "Output Language",
    descriptionLabel: "Unstructured Incident Report",
    descriptionPlaceholder:
      "Paste WhatsApp forwards, caller notes, symptoms, landmarks, or hazard details...",
    imageUploadLabel: "Image / Screenshot (Optional)",
    imageUploadHint: "JPG, PNG, WEBP, GIF, HEIC up to 5 MB",
    removeImage: "Remove image",
    audioSectionLabel: "Voice Recording / Audio (Optional)",
    recordAudio: "Record Voice",
    stopRecording: "Stop Recording",
    uploadAudio: "Upload Audio",
    clearAudio: "Remove audio",
    audioHint: "Record live via microphone or upload MP3, WAV, WEBM, OGG, M4A up to 10 MB",
    analyzeButton: "Analyze Crisis Report",
    analyzingButton: "Analyzing...",
    clearAllButton: "Clear Form",
    loadingBanner: "Analyzing multimodal inputs with Gemini AI...",
    retryButton: "Retry Analysis",
    emptyDashboardTitle: "Ready for Structured Crisis Triage",
    emptyDashboardBody:
      "Submit text, an image, or an audio clip—or select a Sample Scenario—to generate an evidence-separated brief with verified official Indian emergency helplines.",
    disclaimerText:
      "LIFEBridge AI assists emergency coordination and does not replace official emergency responders. In immediate danger, call 112.",
  },
  hi: {
    headerSubtitle: "वास्तविक संकटों को सुरक्षित कार्रवाई में बदलना",
    officialBadge: "112 आपातकालीन सेवा",
    sampleSectionTitle: "नमूना संकट परिदृश्य (Sample Scenarios)",
    sampleSectionSubtitle:
      "फॉर्म भरने के लिए कोई नमूना चुनें और फिर वास्तविक Gemini AI विश्लेषण चलाएं।",
    sampleTag: "SAMPLE SCENARIO",
    sampleLoadedBanner:
      "SAMPLE SCENARIO LOADED — नीचे दिए गए विवरण की समीक्षा करें और वास्तविक Gemini AI विश्लेषण के लिए सबमिट करें।",
    clearSample: "लेबल हटाएं",
    intakeTitle: "संकट रिपोर्ट प्रविष्टि",
    intakeSubtitle:
      "बिखरे हुए संदेश, प्रत्यक्षदर्शी नोट्स, फोटो/स्क्रीनशॉट या ऑडियो रिकॉर्डिंग दर्ज करें।",
    languageLabel: "परिणाम की भाषा",
    descriptionLabel: "अव्यवस्थित घटना विवरण",
    descriptionPlaceholder:
      "मैसेज, कॉल नोट्स, लक्षण, स्थान के संकेत या खतरे का विवरण लिखें या पेस्ट करें...",
    imageUploadLabel: "फोटो / स्क्रीनशॉट (वैकल्पिक)",
    imageUploadHint: "JPG, PNG, WEBP, GIF, HEIC अधिकतम 5 MB",
    removeImage: "फोटो हटाएं",
    audioSectionLabel: "वॉइस रिकॉर्डिंग / ऑडियो (वैकल्पिक)",
    recordAudio: "वॉइस रिकॉर्ड करें",
    stopRecording: "रिकॉर्डिंग रोकें",
    uploadAudio: "ऑडियो अपलोड करें",
    clearAudio: "ऑडियो हटाएं",
    audioHint: "माइक्रोफ़ोन से रिकॉर्ड करें या MP3, WAV, WEBM, OGG, M4A (अधिकतम 10 MB) चुनें",
    analyzeButton: "संकट रिपोर्ट का विश्लेषण करें",
    analyzingButton: "विश्लेषण हो रहा है...",
    clearAllButton: "फॉर्म साफ करें",
    loadingBanner: "Analyzing multimodal inputs with Gemini AI...",
    retryButton: "पुनः प्रयास करें",
    emptyDashboardTitle: "संरचित संकट ट्राइएज के लिए तैयार",
    emptyDashboardBody:
      "सत्यापित भारतीय आपातकालीन हेल्पलाइन और तथ्यों व अनुमानों के स्पष्ट विभाजन के साथ रिपोर्ट पाने के लिए टेक्स्ट, फोटो या ऑडियो सबमिट करें।",
    disclaimerText:
      "LIFEBridge AI assists emergency coordination and does not replace official emergency responders. In immediate danger, call 112.",
  },
};
