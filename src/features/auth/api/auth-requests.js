import api from '@/lib/api';

export function getCurrentUser(token, signal) {
  return api.get("/auth/me", {
    signal,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function verifyEmailToken(token) {
  return api.get(`/auth/verify/${token}`);
}

export function logIn(values) {
  return api.post('/auth/login', values);
}

export function signUp(values) {
  return api.post('/auth/signup', values);
}

export function requestPasswordReset(values) {
  return api.post('/auth/request-password-reset', values);
}

export function resetPassword(values) {
  return api.post('/auth/reset-password', values);
}

export function verifyCode(values) {
  return api.post('/auth/verify-code', values);
}

export function resendCode(values) {
  return api.post('/auth/resend-code', values);
}

export function verifyResetCode(values) {
  return api.post('/auth/verify-reset-code', values);
}
