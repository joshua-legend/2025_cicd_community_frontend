"use client";

import type { ReactNode } from "react";
import { SessionProvider } from "@/providers/session-provider";

export const Providers = ({ children }: { children: ReactNode }) => {
  return <SessionProvider>{children}</SessionProvider>;
};
