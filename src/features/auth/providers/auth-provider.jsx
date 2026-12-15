import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { sessionEvents } from '@/lib/api';
import { getCurrentUser } from '@/features/auth/api/auth-requests';

import { AuthContext } from "@/features/auth/hooks/use-auth";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(() => localStorage.getItem("token")); // reactive
  const navigate = useNavigate();

  useEffect(() => {
    const clearExpiredSession = () => {
      setUser(null);
      setToken(null);
    };
    sessionEvents.addEventListener('expired', clearExpiredSession);
    return () => sessionEvents.removeEventListener('expired', clearExpiredSession);
  }, []);

  // Fetch current user whenever token changes
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const fetchMe = async () => {
      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const { data } = await getCurrentUser(token, signal);
        if (signal.aborted || localStorage.getItem("token") !== token) return;
        setUser({
          id: data.id,
          name: data.name,
          email: data.email,
          createdAt: data.createdAt,
          avatar: data.avatar || null,
          favorites: data.favorites || [],
        });
      } catch (err) {
        if (signal.aborted || localStorage.getItem("token") !== token) return;
        console.error("Auth fetch failed:", err.response?.status || err.code);
        setUser(null);
        localStorage.removeItem("token"); // clear bad token
        setToken(null);
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    };

    fetchMe();
    return () => controller.abort();
  }, [token]);

  // Save token + fetch user
  const login = async (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken); // triggers useEffect → fetches user
  };

  // Clear auth state
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setToken(null);
    navigate("/login");
  };

  return (
    <AuthContext.Provider
      value={{ user, setUser, loading, login, logout, token }}
    >
      {children}
    </AuthContext.Provider>
  );
};
