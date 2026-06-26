import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import * as SecureStore from "expo-secure-store";
import { getErrorMessage } from "../utils/errorMessages";

const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:8080/api";
const ACCESS_TOKEN_KEY = "carpool_utec_access_token";
const REFRESH_TOKEN_KEY = "carpool_utec_refresh_token";

let onUnauthorized: (() => void) | null = null;
let refreshing: Promise<string | null> | null = null;

export const tokenStorage = {
  ACCESS_TOKEN_KEY,
  REFRESH_TOKEN_KEY,
  async set(accessToken: string, refreshToken: string) {
    await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, accessToken);
    await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken);
  },
  async clear() {
    await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
    await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
  },
  async getAccessToken() {
    return SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
  },
  async getRefreshToken() {
    return SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
  }
};

export const setUnauthorizedHandler = (handler: (() => void) | null) => {
  onUnauthorized = handler;
};

export const api = axios.create({
  baseURL: API_URL,
  timeout: 12000,
  headers: {
    "Content-Type": "application/json"
  }
});

api.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  const token = await tokenStorage.getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const refreshAccessToken = async () => {
  if (!refreshing) {
    refreshing = (async () => {
      const refreshToken = await tokenStorage.getRefreshToken();
      if (!refreshToken) return null;
      try {
        const response = await axios.post(`${API_URL}/auth/refresh`, { refreshToken }, { timeout: 12000 });
        const accessToken = response.data?.accessToken;
        const nextRefresh = response.data?.refreshToken || refreshToken;
        if (!accessToken) return null;
        await tokenStorage.set(accessToken, nextRefresh);
        return accessToken;
      } catch {
        await tokenStorage.clear();
        return null;
      } finally {
        refreshing = null;
      }
    })();
  }
  return refreshing;
};

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined;
    if (error.response?.status === 401 && original && !original._retry && !original.url?.includes("/auth/refresh")) {
      original._retry = true;
      const nextToken = await refreshAccessToken();
      if (nextToken) {
        original.headers.Authorization = `Bearer ${nextToken}`;
        return api(original);
      }
      onUnauthorized?.();
    }
    return Promise.reject(error);
  }
);

export { getErrorMessage };
