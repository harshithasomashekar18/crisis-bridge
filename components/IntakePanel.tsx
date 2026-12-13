"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  FileAudio,
  ImagePlus,
  Languages,
  Loader2,
  Mic,
  RefreshCw,
  Send,
  Square,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { UI_COPY } from "@/lib/ui-copy";
import type { PreferredLanguage } from "@/types/crisis";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_AUDIO_BYTES = 10 * 1024 * 1024;
const MAX_DESCRIPTION_CHARS = 8000;

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/heic",
  "image/heif",
]);

const ALLOWED_AUDIO_TYPES = new Set([
  "audio/mpeg",
  "audio/mp3",
  "audio/wav",
  "audio/x-wav",
  "audio/webm",
  "audio/ogg",
  "audio/mp4",
  "audio/aac",
  "audio/m4a",
  "audio/x-m4a",
  "audio/flac",
]);

interface IntakePanelProps {
  language: PreferredLanguage;
  description: string;
  imageFile: File | null;
  audioFile: File | null;
  isSampleScenario: boolean;
  isAnalyzing: boolean;
  apiError: string | null;
  onLanguageChange: (language: PreferredLanguage) => void;
  onDescriptionChange: (value: string) => void;
  onImageChange: (file: File | null) => void;
  onAudioChange: (file: File | null) => void;
  onDismissSampleLabel: () => void;
  onClearAll: () => void;
  onSubmit: () => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}

function pickRecorderMimeType(): string | undefined {
  if (typeof MediaRecorder === "undefined") return undefined;
  const candidates = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/ogg;codecs=opus",
    "audio/mp4",
  ];
  return candidates.find((type) => MediaRecorder.isTypeSupported(type));
}

export function IntakePanel({
  language,
  description,
  imageFile,
  audioFile,
  isSampleScenario,
  isAnalyzing,
  apiError,
  onLanguageChange,
  onDescriptionChange,
  onImageChange,
  onAudioChange,
  onDismissSampleLabel,
  onClearAll,
  onSubmit,
}: IntakePanelProps) {
  const copy = UI_COPY[language];

  const [mediaError, setMediaError] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);

  const imagePreviewUrl = useMemo(
    () => (imageFile ? URL.createObjectURL(imageFile) : null),
    [imageFile],
  );
  const audioPreviewUrl = useMemo(
    () => (audioFile ? URL.createObjectURL(audioFile) : null),
    [audioFile],
  );

  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const audioInputRef = useRef<HTMLInputElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    if (!imagePreviewUrl) return;
    return () => URL.revokeObjectURL(imagePreviewUrl);
  }, [imagePreviewUrl]);

  useEffect(() => {
    if (!audioPreviewUrl) return;
    return () => URL.revokeObjectURL(audioPreviewUrl);
  }, [audioPreviewUrl]);

  useEffect(() => {
    if (!isRecording) return;
    const timer = window.setInterval(() => {
      setRecordingSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRecording]);

  useEffect(() => {
    return () => {
      if (
        mediaRecorderRef.current &&
        mediaRecorderRef.current.state !== "inactive"
      ) {
        mediaRecorderRef.current.stop();
      }
      mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  function handleImageSelect(event: React.ChangeEvent<HTMLInputElement>) {
    setMediaError(null);
    const file = event.target.files?.[0];
    if (!file) return;

    const cleanType = file.type.split(";")[0]?.trim().toLowerCase() ?? "";
    if (!ALLOWED_IMAGE_TYPES.has(cleanType)) {
      setMediaError(
        "Unsupported image format. Please choose JPG, PNG, WEBP, GIF, or HEIC.",
      );
      event.target.value = "";
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setMediaError("Image exceeds the 5 MB size limit.");
      event.target.value = "";
      return;
    }
    onImageChange(file);
  }

  function handleRemoveImage() {
    setMediaError(null);
    onImageChange(null);
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
  }

  function handleAudioFileSelect(event: React.ChangeEvent<HTMLInputElement>) {
    setMediaError(null);
    const file = event.target.files?.[0];
    if (!file) return;

    const cleanType = file.type.split(";")[0]?.trim().toLowerCase() ?? "";
    if (!ALLOWED_AUDIO_TYPES.has(cleanType)) {
      setMediaError(
        "Unsupported audio format. Please upload MP3, WAV, WEBM, OGG, M4A, AAC, or FLAC.",
      );
      event.target.value = "";
      return;
    }
    if (file.size > MAX_AUDIO_BYTES) {
      setMediaError("Audio file exceeds the 10 MB size limit.");
      event.target.value = "";
      return;
    }
    onAudioChange(file);
  }

  function handleClearAudio() {
    setMediaError(null);
    onAudioChange(null);
    if (audioInputRef.current) {
      audioInputRef.current.value = "";
    }
  }

  async function startRecording() {
    setMediaError(null);
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setMediaError(
        "Live voice recording is not supported in this browser. Please upload an audio file instead.",
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      audioChunksRef.current = [];

      const preferredMime = pickRecorderMimeType();
      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime })
        : new MediaRecorder(stream);

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        mediaStreamRef.current = null;
        setIsRecording(false);

        const rawMime = recorder.mimeType || preferredMime || "audio/webm";
        const cleanMime = rawMime.split(";")[0]?.trim() || "audio/webm";
        const ext = cleanMime.split("/")[1] || "webm";
        const blob = new Blob(audioChunksRef.current, { type: cleanMime });

        if (blob.size === 0) {
          setMediaError("No audio was captured. Please try recording again.");
          return;
        }
        if (blob.size > MAX_AUDIO_BYTES) {
          setMediaError("Recorded audio exceeds the 10 MB limit.");
          return;
        }

        const recordedFile = new File([blob], `voice-report.${ext}`, {
          type: cleanMime,
        });
        onAudioChange(recordedFile);
      };

      mediaRecorderRef.current = recorder;
      setRecordingSeconds(0);
      setIsRecording(true);
      recorder.start();
    } catch {
      mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
      setIsRecording(false);
      setMediaError(
        "Microphone access was denied or unavailable. Check browser permissions or upload an audio file.",
      );
    }
  }

  function stopRecording() {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
    }
  }

  function handleFormSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isAnalyzing && !isRecording) {
      onSubmit();
    }
  }

  const hasAnyInput = Boolean(
    description.trim() || imageFile || audioFile,
  );

  return (
    <section
      aria-labelledby="intake-heading"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2
            id="intake-heading"
            className="text-base font-semibold text-slate-900"
          >
            {copy.intakeTitle}
          </h2>
          <p className="mt-0.5 text-xs text-slate-600">
            {copy.intakeSubtitle}
          </p>
        </div>

        <div className="flex flex-col items-start gap-1 sm:items-end">
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
            <Languages className="h-3.5 w-3.5" aria-hidden="true" />
            {copy.languageLabel}
          </span>
                    <div
            role="group"
            aria-label={copy.languageLabel}
            className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
          >
            {[
              { code: "auto", label: "Auto (Match Input)" },
              { code: "en", label: "English" },
              { code: "hi", label: "हिंदी" },
              { code: "kn", label: "ಕನ್ನಡ" },
              { code: "ta", label: "தமிழ்" },
              { code: "te", label: "తెలుగు" },
            ].map((opt) => (
              <button
                key={opt.code}
                type="button"
                disabled={isAnalyzing}
                onClick={() => onLanguageChange(opt.code as PreferredLanguage)}
                aria-pressed={language === opt.code}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:opacity-50 ${
                  language === opt.code
                    ? "bg-slate-900 text-white shadow-xs"
                    : "text-slate-700 hover:bg-white/70 hover:text-slate-950"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {isSampleScenario && (
        <div
          role="status"
          className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950"
        >
          <span className="font-medium">{copy.sampleLoadedBanner}</span>
          <button
            type="button"
            onClick={onDismissSampleLabel}
            className="shrink-0 rounded border border-amber-400 bg-white px-2 py-0.5 text-[11px] font-semibold text-amber-900 hover:bg-amber-100"
          >
            {copy.clearSample}
          </button>
        </div>
      )}

      <form onSubmit={handleFormSubmit} className="space-y-4">
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="crisis-description"
              className="text-xs font-semibold text-slate-800"
            >
              {copy.descriptionLabel}
            </label>
            <span className="text-[11px] text-slate-500">
              {description.length} / {MAX_DESCRIPTION_CHARS}
            </span>
          </div>
          <textarea
            id="crisis-description"
            rows={5}
            maxLength={MAX_DESCRIPTION_CHARS}
            value={description}
            onChange={(e) => onDescriptionChange(e.target.value)}
            placeholder={copy.descriptionPlaceholder}
            disabled={isAnalyzing}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/15 focus:outline-none disabled:bg-slate-50"
          />
        </div>

        {/* Multimodal inputs: Image + Audio */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Image upload */}
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-800">
                {copy.imageUploadLabel}
              </span>
              {imageFile && (
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  disabled={isAnalyzing}
                  className="inline-flex items-center gap-1 rounded text-xs font-medium text-red-700 hover:text-red-800"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  {copy.removeImage}
                </button>
              )}
            </div>

            <input
              ref={imageInputRef}
              id="crisis-image-input"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,image/heic,image/heif"
              onChange={handleImageSelect}
              disabled={isAnalyzing}
              className="sr-only"
            />

            {!imageFile ? (
              <label
                htmlFor="crisis-image-input"
                className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white px-3 py-4 text-center transition hover:border-slate-500 hover:bg-slate-50"
              >
                <ImagePlus
                  className="mb-1.5 h-5 w-5 text-slate-500"
                  aria-hidden="true"
                />
                <span className="text-xs font-medium text-slate-800">
                  Choose Image / Screenshot
                </span>
                <span className="mt-0.5 text-[11px] text-slate-500">
                  {copy.imageUploadHint}
                </span>
              </label>
            ) : (
              <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-2.5">
                {imagePreviewUrl && (
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md border border-slate-200 bg-slate-100">
                    <Image
                      src={imagePreviewUrl}
                      alt="Uploaded crisis evidence preview"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium text-slate-900">
                    {imageFile.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    {formatBytes(imageFile.size)}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Audio recorder + file upload */}
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-800">
                {copy.audioSectionLabel}
              </span>
              {audioFile && (
                <button
                  type="button"
                  onClick={handleClearAudio}
                  disabled={isAnalyzing}
                  className="inline-flex items-center gap-1 rounded text-xs font-medium text-red-700 hover:text-red-800"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  {copy.clearAudio}
                </button>
              )}
            </div>

            <input
              ref={audioInputRef}
              id="crisis-audio-input"
              type="file"
              accept="audio/mpeg,audio/mp3,audio/wav,audio/webm,audio/ogg,audio/mp4,audio/aac,audio/m4a,audio/flac"
              onChange={handleAudioFileSelect}
              disabled={isAnalyzing || isRecording}
              className="sr-only"
            />

            <div className="flex flex-wrap items-center gap-2">
              {!isRecording ? (
                <button
                  type="button"
                  onClick={startRecording}
                  disabled={isAnalyzing}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition hover:border-slate-500 hover:bg-slate-100 disabled:opacity-50"
                >
                  <Mic className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
                  {copy.recordAudio}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopRecording}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-700"
                >
                  <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  {copy.stopRecording} ({formatDuration(recordingSeconds)})
                </button>
              )}

              <label
                htmlFor="crisis-audio-input"
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition hover:border-slate-500 hover:bg-slate-100 ${
                  isAnalyzing || isRecording ? "pointer-events-none opacity-50" : ""
                }`}
              >
                <Upload className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                {copy.uploadAudio}
              </label>
            </div>

            <p className="mt-2 text-[11px] text-slate-500">{copy.audioHint}</p>

            {audioFile && audioPreviewUrl && (
              <div className="mt-2.5 rounded-lg border border-slate-200 bg-white p-2.5">
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-800">
                  <FileAudio
                    className="h-3.5 w-3.5 shrink-0 text-slate-600"
                    aria-hidden="true"
                  />
                  <span className="truncate">{audioFile.name}</span>
                  <span className="ml-auto shrink-0 text-[11px] text-slate-500">
                    {formatBytes(audioFile.size)}
                  </span>
                </div>
                <audio
                  controls
                  src={audioPreviewUrl}
                  className="h-8 w-full"
                />
              </div>
            )}
          </div>
        </div>

        {mediaError && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{mediaError}</span>
          </div>
        )}

        {isAnalyzing && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-900 px-4 py-3 text-xs font-medium text-white"
          >
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>{copy.loadingBanner}</span>
          </div>
        )}

        {apiError && !isAnalyzing && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-900"
          >
            <div className="flex items-start gap-2">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
                aria-hidden="true"
              />
              <span>{apiError}</span>
            </div>
            <button
              type="button"
              onClick={onSubmit}
              disabled={!hasAnyInput}
              className="inline-flex items-center gap-1.5 rounded-md bg-red-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-800 disabled:opacity-50"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.retryButton}
            </button>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              setMediaError(null);
              if (imageInputRef.current) imageInputRef.current.value = "";
              if (audioInputRef.current) audioInputRef.current.value = "";
              onClearAll();
            }}
            disabled={isAnalyzing || isRecording || !hasAnyInput}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            {copy.clearAllButton}
          </button>

          <button
            type="submit"
            disabled={isAnalyzing || isRecording || !hasAnyInput}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {isAnalyzing ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Send className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{isAnalyzing ? copy.analyzingButton : copy.analyzeButton}</span>
          </button>
        </div>
      </form>
    </section>
  );
}
