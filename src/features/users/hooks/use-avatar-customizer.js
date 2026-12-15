import { useRef, useState } from 'react';
import { toast } from 'sonner';
import { saveUserAvatar } from '../api/user-requests';
import {
  createAvatarUrl,
  hasAvatarChanges,
  randomizeAvatar,
  readAvatarOptions,
} from '../utils/avatar-configuration';

export function useAvatarCustomizer(user, setUser) {
  const saved = readAvatarOptions(user.avatar);
  const [changes, setChanges] = useState({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const requestPending = useRef(false);
  const options = { ...saved, ...changes };
  const dirty = hasAvatarChanges(options, saved);
  const avatarUrl = !dirty && user.avatar ? user.avatar : createAvatarUrl(options, user.avatar);

  function update(key, value) {
    setChanges((previous) => ({ ...previous, [key]: value }));
    setError('');
  }

  function reset() {
    setChanges({});
    setError('');
  }

  function randomize() {
    setChanges(randomizeAvatar());
    setError('');
  }

  async function save() {
    if (requestPending.current || (!dirty && user.avatar)) return;
    requestPending.current = true;
    setSaving(true);
    setError('');

    try {
      await saveUserAvatar(avatarUrl);
      setUser((current) => current?.id === user.id ? { ...current, avatar: avatarUrl } : current);
      setChanges({});
      toast.success('Chef’s kiss! Your look is saved.');
    } catch {
      setError('Your look could not be saved. Try again.');
    } finally {
      requestPending.current = false;
      setSaving(false);
    }
  }

  return { options, dirty, avatarUrl, saving, error, update, reset, randomize, save };
}
