"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/hooks/use-session";

interface RequireAuthOptions {
  redirect?: string;
  enabled?: boolean;
}

export const useRequireAuth = ({
  redirect = "/auth/login",
  enabled = true,
}: RequireAuthOptions = {}) => {
  const router = useRouter();
  const { user, status } = useSession();

  useEffect(() => {
    if (!enabled) return;
    if (status === "loading") return;
    if (!user) {
      router.replace(redirect);
    }
  }, [enabled, redirect, router, status, user]);

  return { user, status };
};

