import { createContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { clearStoredSession, getStoredSession, loginUser } from '../services/mockApi';
import type { AuthUser, LoginRequest } from '../types';

export interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (payload: LoginRequest) => Promise<void>;
  logout: () => void;
  setAuthenticatedUser: (nextUser: AuthUser) => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const session = getStoredSession();
    if (session) {
      setUser(session.user);
      setToken(session.token);
    }
  }, []);

  const login = async (payload: LoginRequest) => {
    const response = await loginUser(payload);
    setUser(response.user);
    setToken(response.token);
  };

  const logout = () => {
    clearStoredSession();
    setUser(null);
    setToken(null);
  };

  const setAuthenticatedUser = (nextUser: AuthUser) => {
    setUser(nextUser);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      login,
      logout,
      setAuthenticatedUser,
    }),
    [user, token],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
