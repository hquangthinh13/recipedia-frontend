import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export function useDelayedNavigation() {
  const navigate = useNavigate();
  const active = useRef(false);
  const timer = useRef();

  useEffect(() => {
    active.current = true;
    return () => {
      active.current = false;
      clearTimeout(timer.current);
    };
  }, []);

  return (to, delay) => {
    if (!active.current) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => navigate(to), delay);
  };
}
