export interface SessionUser {
  id: string;
  nickname: string;
  email: string;
}

export interface SessionState {
  user: SessionUser | null;
  status: "loading" | "authenticated" | "unauthenticated";
}

