import { useSessionContext } from "@/providers/session-provider";
export { type SessionUser, type SessionState } from "@/types/session";
export const useSession = () => useSessionContext();

