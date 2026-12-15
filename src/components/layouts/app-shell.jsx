import { useLocation } from 'react-router-dom';
import ScrollToTopButton from '@/components/common/scroll-to-top-button';
import { MusicPlayerHorizontal } from '@/features/music/components/music-player-horizontal';
import Navbar from './navbar';

const AUTH_PATHS = new Set([
  '/login',
  '/signup',
  '/change-password',
  '/verify-reset-code',
  '/reset-password',
]);

export default function AppShell({ children }) {
  const { pathname } = useLocation();
  const hideChrome = AUTH_PATHS.has(pathname) || pathname.startsWith('/verify');
  const hideNavbar = hideChrome || pathname.startsWith('/recipes/');

  return (
    <div className="flex min-h-dvh flex-col">
      {!hideNavbar && <Navbar />}
      {!hideChrome && <MusicPlayerHorizontal />}
      {children}
      <ScrollToTopButton />
    </div>
  );
}
