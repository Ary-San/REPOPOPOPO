import { api, tokenStorage } from "./api";
import { AuthResponse, LoginPayload, RegisterPayload } from "../types/auth";
import { getErrorMessage } from "../utils/errorMessages";

export const authService = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    try {
      const { data } = await api.post<AuthResponse>("/auth/login", payload);
      await tokenStorage.set(data.accessToken, data.refreshToken);
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async register(payload: RegisterPayload): Promise<AuthResponse> {
    try {
      const { data } = await api.post<AuthResponse>("/auth/register", payload);
      await tokenStorage.set(data.accessToken, data.refreshToken);
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async logout() {
    try {
      await tokenStorage.clear();
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  }
};
