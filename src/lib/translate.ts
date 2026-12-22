import { prisma } from '@/lib/db';
import { defaultLocale, locales, type Locale } from '@/i18n/config';

export const GEMINI_KEY_SETTING = 'gemini_api_key';
export const AUTO_TRANSLATE_ES_SETTING = 'auto_translate_es';
const DEFAULT_MODEL = 'gemini-3.5-flash-lite';

export interface TranslatableFields {
  title: string;
  description: string | null;
  imageAlt: string | null;
}

const localeLanguageNames: Record<string, string> = {
  es: 'Spanish',
  pt: 'Portuguese',
  fr: 'French',
  ar: 'Arabic',
  de: 'German',
  it: 'Italian',
};

export function getTargetLocales(): Locale[] {
  return locales.filter((loc) => loc !== defaultLocale);
}

export async function getTranslationSettings(): Promise<{
  apiKey: string;
  autoTranslateEnabled: boolean;
}> {
  try {
    const rows: Array<{ key: string; value: string }> = await prisma.siteSetting.findMany({
      where: { key: { in: [GEMINI_KEY_SETTING, AUTO_TRANSLATE_ES_SETTING] } },
    });
    const map = new Map<string, string>(rows.map((r) => [r.key, r.value]));
    const dbKey = map.get(GEMINI_KEY_SETTING)?.trim() || '';
    const apiKey = dbKey || process.env.GEMINI_API_KEY?.trim() || '';
    const autoFlag = map.get(AUTO_TRANSLATE_ES_SETTING);
    const autoTranslateEnabled = autoFlag !== undefined ? autoFlag === 'true' : Boolean(apiKey);
    return { apiKey, autoTranslateEnabled };
  } catch (error) {
    console.error('Failed to read translation settings:', error);
    return { apiKey: process.env.GEMINI_API_KEY?.trim() || '', autoTranslateEnabled: false };
  }
}

/**
 * Translate a coloring page into ALL active non-default locales defined in
 * `src/i18n/config.ts` in a single Gemini API call.
 * Throws if ANY configured locale fails validation so the caller can abort publishing.
 */
export async function translateToLocales(
  input: TranslatableFields,
  apiKey: string,
  targetLocales: Locale[] = getTargetLocales(),
  model: string = DEFAULT_MODEL
): Promise<Array<{ locale: Locale } & TranslatableFields>> {
  if (!apiKey) {
    throw new Error('Gemini API key is not configured.');
  }
  if (targetLocales.length === 0) {
    return [];
  }

  const languagesList = targetLocales
    .map((loc) => `"${loc}": ${localeLanguageNames[loc] || loc}`)
    .join(', ');

  const prompt = [
    `Translate this single printable coloring page item from English into natural, SEO-friendly text for each target language: ${languagesList}.`,
    `Return ONLY a valid JSON object whose top-level keys are exactly: ${targetLocales.map((l) => `"${l}"`).join(', ')}.`,
    'Each language value must be an object with keys: title, description, imageAlt.',
    'Keep null fields as null. Do not add markdown fences or extra commentary.',
    JSON.stringify({
      title: input.title,
      description: input.description,
      imageAlt: input.imageAlt,
    }),
  ].join('\n\n');

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.2,
        },
      }),
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API error (${res.status}): ${errText.slice(0, 240)}`);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text || typeof text !== 'string') {
    throw new Error('Gemini returned an empty translation response.');
  }

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(text) as Record<string, unknown>;
  } catch {
    throw new Error('Gemini returned invalid JSON for translation.');
  }

  return targetLocales.map((loc) => {
    const obj = parsed?.[loc] as Record<string, unknown> | undefined;
    const translatedTitle = typeof obj?.title === 'string' ? obj.title.trim() : '';
    if (!translatedTitle) {
      throw new Error(`Gemini returned an empty title for locale "${loc}".`);
    }
    return {
      locale: loc,
      title: translatedTitle.substring(0, 150),
      description:
        typeof obj?.description === 'string' && obj.description.trim()
          ? obj.description.trim().substring(0, 1000)
          : null,
      imageAlt:
        typeof obj?.imageAlt === 'string' && obj.imageAlt.trim()
          ? obj.imageAlt.trim().substring(0, 250)
          : null,
    };
  });
}
