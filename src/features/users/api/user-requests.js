import api from '@/lib/api';

export function getTopUsers(limit) {
  return api.get(`/users/top?limit=${limit}`);
}

export function getUserProfile(id, signal) {
  return api.get(`/users/${id}/profile`, { signal });
}

export function getUserConnections(id, type) {
  return api.get(`/users/${id}/${type}`);
}

export function toggleUserFollow(id) {
  return api.post(`/users/${id}/follow`);
}

export function saveUserAvatar(avatarUrl) {
  return api.post('/users/avatar', { avatarUrl });
}

export function getInteractionSummary(id, range, signal) {
  const query = range === undefined ? '' : `?range=${range}`;
  return api.get(`/users/${id}/interactions-summary${query}`, { signal });
}

export function getNotifications(params, token, signal) {
  return api.get(`/users/notifications?${params.toString()}`, {
    signal,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function markNotificationsRead(token) {
  return api.patch('users/notifications/mark-all-read', {}, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
