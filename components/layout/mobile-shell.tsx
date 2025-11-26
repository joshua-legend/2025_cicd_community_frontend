import type { ReactNode } from "react";
import clsx from "clsx";
import { BottomTabBar } from "@/components/navigation/bottom-tab";

interface MobileShellProps {
  children: ReactNode;
  showTabBar?: boolean;
}

export const MobileShell = ({ children, showTabBar = true }: MobileShellProps) => {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[520px] flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      <div className={clsx("flex flex-1 flex-col rounded-t-[32px] bg-[var(--color-bg)] pt-5", showTabBar ? "pb-[120px]" : "pb-10")}>
        <main className="fade-in flex-1 px-5 pb-4">{children}</main>
      </div>
      {showTabBar ? <BottomTabBar /> : null}
    </div>
  );
};

export default MobileShell;
