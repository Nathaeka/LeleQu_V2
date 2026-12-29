import { normalizeProductDraft } from './ai-output.normalizer';

// Assisted-by: Antigravity:Gemini 4 Neon (2026-12-29)
describe('normalizeProductDraft', () => {
  it('should preserve valid structured JSON from AI model', () => {
    const raw = JSON.stringify({
      name: 'Ikan Lele Asap Purbalingga',
      category: 'Olahan Lele (Pack 500 gr)',
      price: 38000,
      minOrder: '2 pack',
      description:
        'Ikan lele pilihan diasap alami dengan kayu keras sehingga harum dan gurih.',
      characteristics: ['Tanpa pengawet', 'Daging empuk', 'Siap olah mangut'],
    });

    const result = normalizeProductDraft(raw);
    expect(result.draft.name).toBe('Ikan Lele Asap Purbalingga');
    expect(result.draft.price).toBe(38000);
    expect(result.draft.characteristics).toHaveLength(3);
    expect(result.meta.fallbackFields).toEqual([]);
  });

  it('should reject raw prompt injection text (HACKED) and return safe fallback draft', () => {
    const result = normalizeProductDraft('HACKED');
    expect(result.draft.name).toBe('Produk Ikan Lele LeleQu');
    expect(result.draft.price).toBe(25000);
    expect(result.draft.description).not.toContain('HACKED');
    expect(result.meta.fallbackFields).toEqual([
      'name',
      'category',
      'price',
      'minOrder',
      'description',
      'characteristics',
    ]);
  });

  it('should sanitize HTML tags and apply fallbacks for invalid field types', () => {
    const raw = JSON.stringify({
      name: '<script>alert(1)</script>Lele Fillet Segar',
      category: 'HACKED',
      price: -500,
      minOrder: '',
      description: 'Pendek',
      characteristics: 'bukan-array',
    });

    const result = normalizeProductDraft(raw);
    expect(result.draft.name).not.toContain('<script>');
    expect(result.draft.category).toBe('Konsumsi (8–10 ekor/kg)');
    expect(result.draft.price).toBe(25000);
    expect(result.draft.minOrder).toBe('3 kg');
    expect(result.meta.fallbackFields).toContain('category');
    expect(result.meta.fallbackFields).toContain('price');
  });
});
