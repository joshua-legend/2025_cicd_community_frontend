"use client";

import { useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Home, PenSquare, UserRound } from "lucide-react";
import clsx from "clsx";
import { useSession } from "@/hooks/use-session";
import { TapScale } from "@/components/animations/tap-scale";

const tabs = [
  {
    id: "home",
    label: "Home",
    href: "/posts",
    Icon: Home,
    requireAuth: false,
  },
  {
    id: "write",
    label: "Write",
    href: "/write",
    Icon: PenSquare,
    requireAuth: true,
  },
  {
    id: "profile",
    label: "Profile",
    href: "/auth/me",
    Icon: UserRound,
    requireAuth: false,
  },
];

export const BottomTabBar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useSession();

  const activeId = useMemo(() => {
    const hit = tabs.find((tab) => pathname?.startsWith(tab.href));
    return hit?.id ?? "home";
  }, [pathname]);

  const handleNavigate = (href: string, requireAuth: boolean) => {
    if (requireAuth && !user) {
      router.push("/auth/login");
      return;
    }
    router.push(href);
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex justify-center sm:relative">
      <nav
        className="m-4 flex w-full max-w-[480px] items-center justify-between rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-2 shadow-[0_16px_40px_rgba(0,0,0,0.12)]"
        style={{
          paddingBottom: "max(env(safe-area-inset-bottom), 8px)",
        }}
        aria-label="하단 탭 탐색"
      >
        {tabs.map(({ id, label, href, Icon, requireAuth }) => {
          const active = id === activeId;
          return (
            <TapScale key={id}>
              <button
                type="button"
                onClick={() => handleNavigate(href, requireAuth)}
                className={clsx(
                  "flex flex-1 flex-col items-center gap-1 rounded-full px-2 py-1 text-[13px] font-medium transition-all duration-150",
                  active
                    ? "text-[var(--color-text)]"
                    : "text-[var(--color-muted)]",
                )}
              >
                <span
                  className={clsx(
                    "flex h-11 w-11 items-center justify-center rounded-full transition-all duration-150",
                    active
                      ? "bg-[var(--color-bg)] text-[var(--color-accent)] shadow-inner"
                      : "bg-transparent",
                  )}
                >
                  <Icon size={22} strokeWidth={active ? 2.5 : 2} />
                </span>
                {label}
              </button>
            </TapScale>
          );
        })}
      </nav>
    </div>
  );
};

export default BottomTabBar;

