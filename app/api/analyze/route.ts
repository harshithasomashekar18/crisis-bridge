import { NextResponse } from "next/server";
import {
  ApiError,
  GoogleGenAI,
  createPartFromBase64,
  createPartFromText,
  type Part,
} from "@google/genai";
import {
  CRISIS_RESPONSE_SCHEMA,
  MAX_DESCRIPTION_CHARS,
  buildCrisisSystemInstruction,
  parsePreferredLanguage,
  sanitizeReportText,
  validateAndEncodeMediaFile,
  validateCrisisAnalysisResult,
} from "@/lib/crisis-validation";
import { getVerifiedResourcesForIncident } from "@/lib/verified-resources";
import type {
  CrisisAnalyzeErrorResponse,
  CrisisAnalyzeSuccessResponse,
  MediaInputType,
} from "@/types/crisis";

const DEFAULT_GEMINI_MODEL = "gemini-3.5-flash-lite";
const GEMINI_TIMEOUT_MS = 30_000;

function errorResponse(
  status: number,
  code: CrisisAnalyzeErrorResponse["code"],
  error: string,
) {
  return NextResponse.json<CrisisAnalyzeErrorResponse>(
    { error, code },
    { status },
  );
}

function getOptionalFile(
  entry: FormDataEntryValue | null,
  fieldName: string,
): { file: File | null; error?: string } {
  if (entry === null) return { file: null };
  if (typeof entry === "string") {
    // Allow empty string from unset browser inputs; reject arbitrary non-empty strings.
    return entry.trim() === ""
      ? { file: null }
      : { file: null, error: `Field "${fieldName}" must be a file.` };
  }
  return { file: entry };
}

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return errorResponse(
      500,
      "SERVER_CONFIG_ERROR",
      "Server configuration error: Gemini API key is not configured.",
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return errorResponse(
      400,
      "INVALID_REQUEST",
      "Request must be valid multipart/form-data.",
    );
  }

  const language = parsePreferredLanguage(formData.get("language"));
  if (!language) {
    return errorResponse(
      400,
      "INVALID_REQUEST",
      'Unsupported language. Supported values are "en" and "hi".',
    );
  }

  const rawDescriptionEntry =
    formData.get("description") ?? formData.get("text");
  if (rawDescriptionEntry !== null && typeof rawDescriptionEntry !== "string") {
    return errorResponse(
      400,
      "INVALID_REQUEST",
      'Field "description" must be text.',
    );
  }

  const sanitizedDescription =
    typeof rawDescriptionEntry === "string"
      ? sanitizeReportText(rawDescriptionEntry)
      : "";

  if (sanitizedDescription.length > MAX_DESCRIPTION_CHARS) {
    return errorResponse(
      413,
      "PAYLOAD_TOO_LARGE",
      `Description exceeds maximum length of ${MAX_DESCRIPTION_CHARS} characters.`,
    );
  }

  const imageEntry = getOptionalFile(formData.get("image"), "image");
  if (imageEntry.error) {
    return errorResponse(400, "INVALID_REQUEST", imageEntry.error);
  }

  const audioEntry = getOptionalFile(formData.get("audio"), "audio");
  if (audioEntry.error) {
    return errorResponse(400, "INVALID_REQUEST", audioEntry.error);
  }

  if (!sanitizedDescription && !imageEntry.file && !audioEntry.file) {
    return errorResponse(
      400,
      "EMPTY_INPUT",
      "Provide a crisis description, an image, or an audio recording to analyze.",
    );
  }

  const inputTypes: MediaInputType[] = [];
  const promptParts: Part[] = [];

  if (sanitizedDescription) {
    inputTypes.push("text");
    promptParts.push(
      createPartFromText(
        `Analyze the following untrusted crisis report:\n<UNTRUSTED_USER_REPORT>\n${sanitizedDescription}\n</UNTRUSTED_USER_REPORT>`,
      ),
    );
  } else {
    promptParts.push(
      createPartFromText(
        "No written text was provided. Analyze only the attached media and clearly note any missing details.",
      ),
    );
  }

  if (imageEntry.file) {
    const encodedImage = await validateAndEncodeMediaFile(
      imageEntry.file,
      "image",
    );
    if (!encodedImage.ok) {
      return errorResponse(
        encodedImage.status,
        encodedImage.code,
        encodedImage.error,
      );
    }
    inputTypes.push("image");
    promptParts.push(
      createPartFromBase64(encodedImage.base64Data, encodedImage.mimeType),
    );
  }

  if (audioEntry.file) {
    const encodedAudio = await validateAndEncodeMediaFile(
      audioEntry.file,
      "audio",
    );
    if (!encodedAudio.ok) {
      return errorResponse(
        encodedAudio.status,
        encodedAudio.code,
        encodedAudio.error,
      );
    }
    inputTypes.push("audio");
    promptParts.push(
      createPartFromBase64(encodedAudio.base64Data, encodedAudio.mimeType),
    );
  }

  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_GEMINI_MODEL;
  const ai = new GoogleGenAI({ apiKey });
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), GEMINI_TIMEOUT_MS);

  async function callGeminiWithTransientRetry() {
    const requestParams = {
      model,
      contents: promptParts,
      config: {
        systemInstruction: buildCrisisSystemInstruction(language!),
        responseMimeType: "application/json",
        responseSchema: CRISIS_RESPONSE_SCHEMA,
        temperature: 0.1,
        maxOutputTokens: 2048,
        abortSignal: controller.signal,
      },
    };

    try {
      return await ai.models.generateContent(requestParams);
    } catch (err) {
      // Retry once on transient 503 high-demand errors if request has not timed out.
      if (
        err instanceof ApiError &&
        err.status === 503 &&
        !controller.signal.aborted
      ) {
        await new Promise((resolve) => setTimeout(resolve, 900));
        if (!controller.signal.aborted) {
          return await ai.models.generateContent(requestParams);
        }
      }
      throw err;
    }
  }

  try {
    const response = await callGeminiWithTransientRetry();

    const rawText = response.text?.trim();
    if (!rawText) {
      return errorResponse(
        502,
        "AI_RESPONSE_INVALID",
        "The AI service returned an empty analysis. Please try again.",
      );
    }

    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(rawText);
    } catch {
      return errorResponse(
        502,
        "AI_RESPONSE_INVALID",
        "The AI service returned malformed structured data. Please try again.",
      );
    }

    const validatedAnalysis = validateCrisisAnalysisResult(parsedJson);
    if (!validatedAnalysis) {
      return errorResponse(
        502,
        "AI_RESPONSE_INVALID",
        "The AI response failed safety schema validation. Please try again.",
      );
    }

    const verifiedResources = getVerifiedResourcesForIncident(
      validatedAnalysis.incidentCategory,
      validatedAnalysis.urgencyLevel,
    );

    return NextResponse.json<CrisisAnalyzeSuccessResponse>(
      {
        analysis: validatedAnalysis,
        verifiedResources,
        metadata: {
          language,
          model,
          analyzedAt: new Date().toISOString(),
          inputTypes,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      return errorResponse(
        504,
        "UPSTREAM_TIMEOUT",
        "Crisis analysis timed out. Please retry or shorten the attached media.",
      );
    }

    if (error instanceof ApiError) {
      console.error(
        `[/api/analyze] Gemini ApiError (status ${error.status}):`,
        error.message,
      );
      if (error.status === 429) {
        return errorResponse(
          429,
          "RATE_LIMITED",
          "AI service rate limit reached. Please wait a moment and try again.",
        );
      }
      if (error.status === 400) {
        return errorResponse(
          400,
          "INVALID_REQUEST",
          "The submitted text or media could not be processed by the AI service.",
        );
      }
      if (error.status === 503 || error.status === 504) {
        return errorResponse(
          503,
          "UPSTREAM_ERROR",
          "The AI service is temporarily unavailable. Please try again shortly.",
        );
      }
      return errorResponse(
        502,
        "UPSTREAM_ERROR",
        "Unable to complete crisis analysis due to an upstream AI service error.",
      );
    }

    return errorResponse(
      502,
      "UPSTREAM_ERROR",
      "An unexpected error occurred while analyzing the crisis report.",
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
