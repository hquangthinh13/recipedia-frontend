import axios from 'axios';
import { toast } from 'sonner';

const backendUrl = import.meta.env.VITE_API_URL?.trim() ||
  (import.meta.env.DEV ? 'http://localhost:5001' : '');
const BASE_URL = `${backendUrl.replace(/\/+$/, '')}/api`;

export const sessionEvents = new EventTarget();

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: false, // using JWT, not cookies
});

// Interceptor to attach token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Simple flag to avoid spamming multiple 429 toasts at once
let showingRateLimitToast = false;

// Auto-logout on 401/403 + global 429 handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (status === 429) {
      const msg = error.response?.data?.message || 'Too many requests, try again later';
      if (!showingRateLimitToast) {
        showingRateLimitToast = true;
        toast.error(msg, {
          onDismiss: () => {
            showingRateLimitToast = false;
          },
        });
      }
      // Do NOT logout, just inform user; still reject so callers know the request failed
      return Promise.reject(error);
    }

    const currentToken = localStorage.getItem('token');
    if ((status === 401 || status === 403) && currentToken &&
        error.config?.headers?.Authorization === 'Bearer ' + currentToken) {
      localStorage.removeItem('token');
      sessionEvents.dispatchEvent(new Event('expired'));
      toast.error('Session expired. Please log in again');
    }

    return Promise.reject(error);
  },
);
export default api;
