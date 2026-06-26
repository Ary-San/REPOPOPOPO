import React, { createContext, ReactNode, useEffect, useMemo, useState } from "react";
import { authService } from "../services/authService";
import { setUnauthorizedHandler, tokenStorage } from "../services/api";
import { userService } from "../services/userService";
import { LoginPayload, RegisterPayload } from "../types/auth";
import { User } from "../types/user";

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  refreshMe: () => Promise<void>;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const logout = async () => {
    await authService.logout();
    setUser(null);
  };

  const refreshMe = async () => {
    setError(null);
    const me = await userService.me();
    setUser(me);
  };

  useEffect(() => {
    setUnauthorizedHandler(() => {
      void logout();
    });
    const bootstrap = async () => {
      try {
        const token = await tokenStorage.getAccessToken();
        if (token) await refreshMe();
      } catch {
        await tokenStorage.clear();
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    void bootstrap();
    return () => setUnauthorizedHandler(null);
  }, []);

  const login = async (payload: LoginPayload) => {
    setLoading(true);
    setError(null);
    try {
      const response = await authService.login(payload);
      setUser(response.user);
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "No se pudo iniciar sesion.";
      setError(message);
      throw caught;
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload: RegisterPayload) => {
    setLoading(true);
    setError(null);
    try {
      const response = await authService.register(payload);
      setUser(response.user);
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "No se pudo crear la cuenta.";
      setError(message);
      throw caught;
    } finally {
      setLoading(false);
    }
  };

  const value = useMemo(
    () => ({ user, loading, error, isAuthenticated: Boolean(user), login, register, refreshMe, logout }),
    [user, loading, error]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
