import { apiFetch } from "@/lib/api-client";
import type { SessionUser } from "@/types/session";

export interface AuthResponse {
  user: SessionUser;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload extends LoginPayload {
  nickname: string;
}

export const register = (payload: RegisterPayload) =>
  apiFetch<AuthResponse>("/auth/register", {
    method: "POST",
    json: payload,
  });

export const login = (payload: LoginPayload) =>
  apiFetch<AuthResponse>("/auth/login", {
    method: "POST",
    json: payload,
  });

export const logout = () =>
  apiFetch<void>("/auth/logout", {
    method: "POST",
  });

export const getSession = () =>
  apiFetch<SessionUser>("/auth/me", {
    method: "GET",
  });

