import { AUTH_ENDPOINT } from '../config/api.js';

export const AUTH_STORAGE_KEY = 'lelequ_admin_session';

// Assisted-by: Antigravity:Gemini 4 Neon (2026-12-15)
export const getStoredAuth = () => {
  for (const storage of [localStorage, sessionStorage]) {
    try {
      const raw = storage.getItem(AUTH_STORAGE_KEY);
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.accessToken && parsed.user) {
        return parsed;
      }
    } catch {
      storage.removeItem(AUTH_STORAGE_KEY);
    }
  }
  return null;
};

export const getAccessToken = () => {
  return getStoredAuth()?.accessToken || null;
};

export const saveAuthSession = (session, rememberMe = true) => {
  localStorage.removeItem(AUTH_STORAGE_KEY);
  sessionStorage.removeItem(AUTH_STORAGE_KEY);
  if (!session) return;
  const targetStorage = rememberMe ? localStorage : sessionStorage;
  targetStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
};

export const clearAuthSession = () => {
  localStorage.removeItem(AUTH_STORAGE_KEY);
  sessionStorage.removeItem(AUTH_STORAGE_KEY);
};

const parseAuthResponse = async (response) => {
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
      : rawMessage || `Permintaan autentikasi gagal (HTTP ${response.status})`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return body;
};

export const authApi = {
  async register({ name, email, password }) {
    const response = await fetch(`${AUTH_ENDPOINT}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password }),
    });
    const body = await parseAuthResponse(response);
    return body?.data ?? body;
  },

  async login({ email, password }) {
    const response = await fetch(`${AUTH_ENDPOINT}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });
    const body = await parseAuthResponse(response);
    const accessToken = body?.accessToken || body?.data?.accessToken;
    const user = body?.data?.user || body?.user;
    if (!accessToken || !user) {
      throw new Error('Respons login tidak menyertakan accessToken.');
    }
    return { accessToken, user };
  },

  async getProfile(token = getAccessToken()) {
    const headers = {};
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    const response = await fetch(`${AUTH_ENDPOINT}/profile`, {
      headers,
    });
    const body = await parseAuthResponse(response);
    return body?.data ?? body;
  },
};
