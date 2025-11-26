"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, Sparkles } from "lucide-react";
import clsx from "clsx";

interface PageHeaderProps {
  title?: ReactNode;
  description?: ReactNode;
  rightSlot?: ReactNode;
  backVisible?: boolean;
}

export const PageHeader = ({ title, description, rightSlot, backVisible }: PageHeaderProps) => {
  const router = useRouter();

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-gradient-to-r from-white via-[#fff5f7] to-[#f3f8ff] px-5 py-4 shadow-[0_20px_45px_rgba(0,0,0,0.08)]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-1 items-start gap-3">
          {backVisible ? (
            <button
              aria-label="뒤로 가기"
              onClick={() => router.back()}
              className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--color-border)] bg-white text-[var(--color-text)] transition hover:bg-[rgba(255,255,255,0.8)] active:scale-95"
            >
              <ChevronLeft size={20} />
            </button>
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[rgba(255,45,85,0.1)] text-[var(--color-accent)]">
              <Sparkles size={18} />
            </div>
          )}
          <div className="min-w-0">
            <h1 className={clsx("text-lg font-semibold tracking-tight text-[var(--color-text)]")}>{title}</h1>
            {description ? <p className="mt-1 text-sm text-[var(--color-muted)]">{description}</p> : null}
          </div>
        </div>
        {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
      </div>
    </div>
  );
};

export default PageHeader;
