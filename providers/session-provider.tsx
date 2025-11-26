"use client";

import type { ReactNode } from "react";
import useSWR, { type KeyedMutator } from "swr";
import { createContext, useContext, useMemo } from "react";
import { getSession, login, logout, register } from "@/lib/auth";
import type { SessionState, SessionUser } from "@/types/session";

interface SessionContextValue extends SessionState {
  refresh: KeyedMutator<SessionUser | null>;
  login: typeof login;
  logout: typeof logout;
  register: typeof register;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export const SessionProvider = ({ children }: { children: ReactNode }) => {
  const { data, isLoading, error, mutate } = useSWR<SessionUser | null>(
    "/auth/me",
    async () => {
      try {
        return await getSession();
      } catch {
        return null;
      }
    },
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    }
  );

  const value = useMemo<SessionContextValue>(
    () => ({
      user: data ?? null,
      status: isLoading ? "loading" : data ? "authenticated" : error ? "unauthenticated" : "unauthenticated",
      refresh: mutate,
      login: async (payload) => {
        const response = await login(payload);
        await mutate(response.user, { revalidate: false });
        return response;
      },
      register: async (payload) => {
        const response = await register(payload);
        await mutate(response.user, { revalidate: false });
        return response;
      },
      logout: async () => {
        await logout();
        await mutate(null, { revalidate: false });
      },
    }),
    [data, isLoading, error, mutate]
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
};

export const useSessionContext = () => {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error("SessionProvider 내부에서만 useSession을 사용할 수 있습니다.");
  }
  return context;
};
