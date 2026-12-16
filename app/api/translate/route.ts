import { GoogleGenAI } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';
import { EN_DICTIONARY, STATIC_DICTIONARIES, type TranslationDictionary } from '@/lib/i18n/dictionary';
import { getLocaleOption, isValidLocaleCode, sanitizeTranslatedDictionary } from '@/lib/i18n/translation-helpers';

const serverTranslationCache = new Map<string, TranslationDictionary>();

const MAX_REQUEST_BYTES = 48_000;

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    if (rawBody.length > MAX_REQUEST_BYTES) {
      return NextResponse.json(
        { error: 'Translation payload exceeds maximum allowed size.' },
        { status: 413 }
      );
    }

    const body = JSON.parse(rawBody) as {
      targetLang?: unknown;
      source?: unknown;
    };

    const targetLang = typeof body.targetLang === 'string' ? body.targetLang.trim() : '';
    if (!targetLang || !isValidLocaleCode(targetLang)) {
      return NextResponse.json(
        { error: 'Unsupported or invalid target language code.' },
        { status: 400 }
      );
    }

    // Serve pre-seeded static dictionaries immediately
    if (STATIC_DICTIONARIES[targetLang]) {
      return NextResponse.json({
        targetLang,
        translations: STATIC_DICTIONARIES[targetLang],
        cached: true,
      });
    }

    // Serve from server-side in-memory cache
    const cachedDict = serverTranslationCache.get(targetLang);
    if (cachedDict) {
      return NextResponse.json({
        targetLang,
        translations: cachedDict,
        cached: true,
      });
    }

    // Validate optional custom source subset or default to authoritative EN_DICTIONARY
    const sourceDict: TranslationDictionary =
      body.source && typeof body.source === 'object' && !Array.isArray(body.source)
        ? sanitizeTranslatedDictionary(body.source, EN_DICTIONARY)
        : EN_DICTIONARY;

    const localeMeta = getLocaleOption(targetLang);
    const ai = getAiClient();
    if (!ai) {
      return NextResponse.json(
        { error: 'Translation service is not configured with a valid Gemini API key.' },
        { status: 503 }
      );
    }

    const targetLabel = localeMeta
      ? `${localeMeta.name} (${localeMeta.nativeName}, BCP-47 code: ${localeMeta.code})`
      : targetLang;

    const systemInstruction = [
      `You are a professional localization specialist translating a luxury creative developer portfolio into ${targetLabel}.`,
      'Return ONLY a valid JSON object matching the exact keys of the input JSON.',
      'STRICT RULES:',
      '1. Preserve every JSON key verbatim—never add, remove, or rename keys.',
      '2. Preserve brand and proper names when appropriate: "Abdulobriy", "Abdulobriy Gofurov", "Meta IT School", "Andijan", and project titles such as "Allianz Arena", "24 School Official", "Band Up AI", "NEXUS ARENA", "CuraNova Pharmacy", "Valmora", "Disney", "Panda Villas", "New Year Shop", "Uzbekistan National", "Harry Potter", "Kestrel Systems", "Apple", "Saber Seven".',
      '3. Preserve technical terms like WebGL, GLSL, Three.js, GSAP, Full-Stack, API, UI/UX, RTL, C1–C2, HTTP, SEO when standard in the target language.',
      '4. Never translate or alter URLs, email addresses (dgehrg33@gmail.com), or handles (@ _abdu1boriy_12, @A_B_D_U_L_B_O_R, @night_silent_w).',
      '5. Keep UI labels concise, natural, and idiomatic in the target language.',
    ].join('\n');

    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      system_instruction: systemInstruction,
      input: JSON.stringify(sourceDict),
      generation_config: {
        thinking_level: 'low',
      },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
      },
      store: false,
    });

    const outputText = interaction.output_text?.trim();
    if (!outputText) {
      return NextResponse.json(
        { error: 'Translation model returned an empty response.' },
        { status: 502 }
      );
    }

    // Strip potential markdown fences if any appeared
    const cleanedJson = outputText
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/```$/i, '')
      .trim();

    const parsed = JSON.parse(cleanedJson) as unknown;
    const validated = sanitizeTranslatedDictionary(parsed, EN_DICTIONARY);

    serverTranslationCache.set(targetLang, validated);

    return NextResponse.json({
      targetLang,
      translations: validated,
      cached: false,
    });
  } catch (err) {
    console.error('Translation API error:', err);
    return NextResponse.json(
      { error: 'Failed to translate portfolio content. Please try again.' },
      { status: 500 }
    );
  }
}
