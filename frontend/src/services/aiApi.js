import { AI_PRODUCT_DRAFT_ENDPOINT } from '../config/api.js';
import { getAccessToken } from './authApi.js';

// Assisted-by: Antigravity:Gemini 4 Neon (2026-12-29)
export const aiApi = {
  async generateProductDraft(prompt) {
    const token = getAccessToken();
    const headers = {
      'Content-Type': 'application/json',
    };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(AI_PRODUCT_DRAFT_ENDPOINT, {
      method: 'POST',
      headers,
      body: JSON.stringify({ prompt }),
    });

    let body = null;
    try {
      body = await response.json();
    } catch {
      body = null;
    }

    if (!response.ok) {
      const rawMessage = body?.message;
      const message = Array.isArray(rawMessage)
        ? rawMessage.join(' ')
        : rawMessage || `Permintaan AI gagal (HTTP ${response.status})`;
      const error = new Error(message);
      error.status = response.status;
      throw error;
    }

    return {
      draft: body?.data,
      meta: body?.meta,
      message: body?.message,
    };
  },
};
