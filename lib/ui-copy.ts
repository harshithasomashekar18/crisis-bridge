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

const BASE_UI_COPY: Record<"en" | "hi" | "kn", UiCopy> = {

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
    kn: {
    headerSubtitle: "ನೈಜ ಬಿಕ್ಕಟ್ಟುಗಳನ್ನು ಸುರಕ್ಷಿತ ಕ್ರಮವಾಗಿ ಬದಲಾಯಿಸುವುದು",
    officialBadge: "112 ತುರ್ತು ಸೇವೆ",
    sampleSectionTitle: "ಮಾದರಿ ಬಿಕ್ಕಟ್ಟು ಸನ್ನಿವೇಶಗಳು (Sample Scenarios)",
    sampleSectionSubtitle:
      "ಫಾರ್ಮ್ ತುಂಬಲು ಮಾದರಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ನೇರ Gemini AI ವಿಶ್ಲೇಷಣೆ ನಡೆಸಿ.",
    sampleTag: "SAMPLE SCENARIO",
    sampleLoadedBanner:
      "SAMPLE SCENARIO LOADED — ಕೆಳಗಿನ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ನೈಜ Gemini AI ವಿಶ್ಲೇಷಣೆಗೆ ಸಲ್ಲಿಸಿ.",
    clearSample: "ಲೇಬಲ್ ತೆಗೆದುಹಾಕಿ",
    intakeTitle: "ಬಿಕ್ಕಟ್ಟು ವರದಿ ದಾಖಲಾತಿ",
    intakeSubtitle:
      "ಚದುರಿದ ಸಂದೇಶಗಳು, ಸಾಕ್ಷಿಗಳ ಟಿಪ್ಪಣಿಗಳು, ಫೋಟೋಗಳು ಅಥವಾ ಧ್ವನಿ ರೆಕಾರ್ಡಿಂಗ್‌ಗಳನ್ನು ಸೇರಿಸಿ.",
    languageLabel: "ಫಲಿತಾಂಶದ ಭಾಷೆ",
    descriptionLabel: "ಘಟನೆಯ ವಿವರ",
    descriptionPlaceholder:
      "ಸಂದೇಶಗಳು, ಕರೆ ಟಿಪ್ಪಣಿಗಳು, ಸ್ಥಳದ ಗುರುತುಗಳು ಅಥವಾ ಅಪಾಯದ ವಿವರಗಳನ್ನು ಬರೆಯಿರಿ...",
    imageUploadLabel: "ಫೋಟೋ / ಸ್ಕ್ರೀನ್‌ಶಾಟ್ (ಐಚ್ಛಿಕ)",
    imageUploadHint: "JPG, PNG, WEBP, GIF, HEIC ಗರಿಷ್ಠ 5 MB",
    removeImage: "ಫೋಟೋ ತೆಗೆದುಹಾಕಿ",
    audioSectionLabel: "ಧ್ವನಿ ರೆಕಾರ್ಡಿಂಗ್ / ಆಡಿಯೋ (ಐಚ್ಛಿಕ)",
    recordAudio: "ಧ್ವನಿ ರೆಕಾರ್ಡ್ ಮಾಡಿ",
    stopRecording: "ರೆಕಾರ್ಡಿಂಗ್ ನಿಲ್ಲಿಸಿ",
    uploadAudio: "ಆಡಿಯೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    clearAudio: "ಆಡಿಯೋ ತೆಗೆದುಹಾಕಿ",
    audioHint: "ಮೈಕ್ರೊಫೋನ್ ಮೂಲಕ ರೆಕಾರ್ಡ್ ಮಾಡಿ ಅಥವಾ MP3, WAV, WEBM, OGG, M4A (ಗರಿಷ್ಠ 10 MB) ಆಯ್ಕೆಮಾಡಿ",
    analyzeButton: "ವರದಿಯನ್ನು ವಿಶ್ಲೇಷಿಸಿ",
    analyzingButton: "ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
    clearAllButton: "ಫಾರ್ಮ್ ತೆರವುಗೊಳಿಸಿ",
    loadingBanner: "Gemini AI ಮೂಲಕ ಇನ್‌ಪುಟ್‌ಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
    retryButton: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
    emptyDashboardTitle: "ತುರ್ತು ವಿಶ್ಲೇಷಣೆಗೆ ಸಿದ್ಧವಾಗಿದೆ",
    emptyDashboardBody:
      "ದೃಢೀಕೃತ ಭಾರತೀಯ ತುರ್ತು ಸಹಾಯವಾಣಿಗಳು ಮತ್ತು ಸ್ಪಷ್ಟ ಕ್ರಮಗಳ ವರದಿ ಪಡೆಯಲು ಪಠ್ಯ, ಫೋಟೋ ಅಥವಾ ಆಡಿಯೋ ಸಲ್ಲಿಸಿ.",
    disclaimerText:
      "LIFEBridge AI ತುರ್ತು ಸಮನ್ವಯಕ್ಕೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ ಮತ್ತು ಅಧಿಕೃತ ತುರ್ತು ಸೇವೆಗಳಿಗೆ ಪರ್ಯಾಯವಲ್ಲ. ತಕ್ಷಣದ ಅಪಾಯದಲ್ಲಿದ್ದರೆ 112 ಗೆ ಕರೆ ಮಾಡಿ.",
  },
};

export const UI_COPY: Record<PreferredLanguage, UiCopy> = {
  auto: BASE_UI_COPY.en,
  en: BASE_UI_COPY.en,
  hi: BASE_UI_COPY.hi,
  kn: BASE_UI_COPY.kn,
  ta: BASE_UI_COPY.en,
  te: BASE_UI_COPY.en,
};

