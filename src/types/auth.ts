import { User } from "./user";

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  name: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  studentCode: string;
  career: string;
  cycle: number;
};

export type AuthResponse = {
  tokenType: string;
  accessToken: string;
  refreshToken: string;
  user: User;
};
