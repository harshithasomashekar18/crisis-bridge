"use client";

import { useState } from "react";
import { PhoneCall, ShieldAlert } from "lucide-react";
import { AnalysisDashboard } from "@/components/AnalysisDashboard";
import { Header } from "@/components/Header";
import { IntakePanel } from "@/components/IntakePanel";
import { SampleScenarios } from "@/components/SampleScenarios";
import type { SampleScenario } from "@/lib/sample-scenarios";
import { UI_COPY } from "@/lib/ui-copy";
import type {
  CrisisAnalyzeErrorResponse,
  CrisisAnalyzeSuccessResponse,
  PreferredLanguage,
} from "@/types/crisis";

export function CrisisBridgeApp() {
  const [language, setLanguage] = useState<PreferredLanguage>("auto");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>(null);
  const [isSampleScenario, setIsSampleScenario] = useState(false);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] =
    useState<CrisisAnalyzeSuccessResponse | null>(null);

  const copy = UI_COPY[language];

  function handleSelectScenario(scenario: SampleScenario) {
    setLanguage(scenario.language);
    setDescription(scenario.description);
    setActiveScenarioId(scenario.id);
    setIsSampleScenario(true);
    setApiError(null);
  }

  function handleDescriptionChange(value: string) {
    setDescription(value);
    if (activeScenarioId) {
      setActiveScenarioId(null);
    }
  }

  function handleClearAll() {
    setDescription("");
    setImageFile(null);
    setAudioFile(null);
    setActiveScenarioId(null);
    setIsSampleScenario(false);
    setApiError(null);
  }

  async function handleAnalyzeSubmit() {
    if (!description.trim() && !imageFile && !audioFile) {
      setApiError(
        "Please enter a crisis description, upload an image, or attach an audio recording.",
      );
      return;
    }

    setIsAnalyzing(true);
    setApiError(null);

    try {
      const formData = new FormData();
      formData.append("language", language);
      if (description.trim()) {
        formData.append("description", description.trim());
      }
      if (imageFile) {
        formData.append("image", imageFile);
      }
      if (audioFile) {
        formData.append("audio", audioFile);
      }

      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      const payload: unknown = await response.json().catch(() => null);

      if (!response.ok) {
        const errPayload = payload as Partial<CrisisAnalyzeErrorResponse> | null;
        throw new Error(
          errPayload?.error ||
            `Analysis request failed (HTTP ${response.status}). Please retry.`,
        );
      }

      setAnalysisResult(payload as CrisisAnalyzeSuccessResponse);
    } catch (error) {
      setApiError(
        error instanceof Error
          ? error.message
          : "Unable to analyze the crisis report. Please check your connection and retry.",
      );
    } finally {
      setIsAnalyzing(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Header language={language} />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <SampleScenarios
          language={language}
          activeScenarioId={activeScenarioId}
          disabled={isAnalyzing}
          onSelectScenario={handleSelectScenario}
        />

        <IntakePanel
          language={language}
          description={description}
          imageFile={imageFile}
          audioFile={audioFile}
          isSampleScenario={isSampleScenario}
          isAnalyzing={isAnalyzing}
          apiError={apiError}
          onLanguageChange={setLanguage}
          onDescriptionChange={handleDescriptionChange}
          onImageChange={setImageFile}
          onAudioChange={setAudioFile}
          onDismissSampleLabel={() => setIsSampleScenario(false)}
          onClearAll={handleClearAll}
          onSubmit={handleAnalyzeSubmit}
        />

        <AnalysisDashboard language={language} result={analysisResult} />
      </main>

      <footer className="sticky bottom-0 z-20 border-t border-red-200 bg-red-50/95 backdrop-blur-xs print:static print:bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-start gap-2 text-xs font-medium text-red-950 sm:items-center">
            <ShieldAlert
              className="mt-0.5 h-4 w-4 shrink-0 text-red-700 sm:mt-0"
              aria-hidden="true"
            />
            <span>{copy.disclaimerText}</span>
          </div>

          <a
            href="tel:112"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-red-700 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call 112</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
