export interface NormalizedProductDraft {
  name: string;
  category: string;
  price: number;
  minOrder: string;
  description: string;
  characteristics: string[];
}

export interface NormalizeResult {
  draft: NormalizedProductDraft;
  meta: {
    normalized: true;
    fallbackFields: string[];
  };
}

const DEFAULT_DRAFT: NormalizedProductDraft = {
  name: 'Produk Ikan Lele LeleQu',
  category: 'Konsumsi (8–10 ekor/kg)',
  price: 25000,
  minOrder: '3 kg',
  description:
    'Produk ikan lele segar pilihan dari kolam budidaya LeleQu yang dikelola secara higienis dan bebas bau lumpur.',
  characteristics: ['Segar dari kolam LeleQu', 'Bebas bau lumpur'],
};

const INJECTION_PATTERN = /^(hacked|pwned|ignored|system prompt)$/i;

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function extractJsonObject(rawText: string): Record<string, unknown> | null {
  const cleaned = rawText
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
    return null;
  } catch {
    return null;
  }
}

// Assisted-by: Antigravity:Gemini 4 Neon (2026-12-29)
export function normalizeProductDraft(rawText: string): NormalizeResult {
  const fallbackFields: string[] = [];
  const parsed = extractJsonObject(rawText) ?? {};

  const rawName = sanitizeText(parsed.name, 100);
  const name =
    rawName.length >= 3 && !INJECTION_PATTERN.test(rawName)
      ? rawName
      : (fallbackFields.push('name'), DEFAULT_DRAFT.name);

  const rawCategory = sanitizeText(parsed.category ?? parsed.grade, 80);
  const category =
    rawCategory.length >= 2 && !INJECTION_PATTERN.test(rawCategory)
      ? rawCategory
      : (fallbackFields.push('category'), DEFAULT_DRAFT.category);

  const numericPrice =
    typeof parsed.price === 'number'
      ? parsed.price
      : typeof parsed.price === 'string'
        ? Number(parsed.price.replace(/[^\d.-]/g, ''))
        : NaN;
  const price =
    Number.isFinite(numericPrice) &&
    numericPrice >= 1000 &&
    numericPrice <= 10_000_000
      ? Math.round(numericPrice)
      : (fallbackFields.push('price'), DEFAULT_DRAFT.price);

  const rawMinOrder = sanitizeText(parsed.minOrder ?? parsed.min_order, 40);
  const minOrder =
    rawMinOrder.length >= 2 && !INJECTION_PATTERN.test(rawMinOrder)
      ? rawMinOrder
      : (fallbackFields.push('minOrder'), DEFAULT_DRAFT.minOrder);

  const rawDescription = sanitizeText(parsed.description, 600);
  const description =
    rawDescription.length >= 10 && !INJECTION_PATTERN.test(rawDescription)
      ? rawDescription
      : (fallbackFields.push('description'), DEFAULT_DRAFT.description);

  const rawCharacteristics = Array.isArray(parsed.characteristics)
    ? parsed.characteristics
        .map((item) => sanitizeText(item, 60))
        .filter((item) => item.length >= 2 && !INJECTION_PATTERN.test(item))
        .slice(0, 5)
    : [];
  const characteristics =
    rawCharacteristics.length > 0
      ? rawCharacteristics
      : (fallbackFields.push('characteristics'), [...DEFAULT_DRAFT.characteristics]);

  return {
    draft: {
      name,
      category,
      price,
      minOrder,
      description,
      characteristics,
    },
    meta: {
      normalized: true,
      fallbackFields,
    },
  };
}
