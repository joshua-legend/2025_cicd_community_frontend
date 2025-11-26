"use client";

import Link from "next/link";
import { useSession } from "@/hooks/use-session";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";

export const ProfileScreen = () => {
  const { user, status, logout } = useSession();

  if (status === "loading") {
    return (
      <div className="space-y-4">
        <div className="h-12 animate-pulse rounded-full bg-[rgba(0,0,0,0.05)]" />
        <div className="h-40 animate-pulse rounded-3xl bg-[rgba(0,0,0,0.05)]" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="space-y-5">
        <PageHeader title="내 정보" />
        <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-10 text-center shadow-[0_16px_40px_rgba(0,0,0,0.04)]">
          <p className="text-lg font-semibold text-[var(--color-text)]">로그인하고 내 활동을 확인하세요</p>
          <p className="mt-2 text-sm text-[var(--color-muted)]">이메일과 비밀번호만 있으면 빠르게 참여할 수 있어요.</p>
          <div className="mt-6 flex flex-col items-center gap-3">
            <Button
              fullWidth
              className="flex items-center justify-center bg-gradient-to-r from-[#ff2d55] via-[#ff7a7a] to-[#ffb347] text-white shadow-[0_18px_40px_rgba(255,45,85,0.35)] hover:brightness-110"
              asChild
            >
              <Link className="flex items-center justify-center h-9" href="/auth/login">
                로그인
              </Link>
            </Button>
            <Button variant="ghost" fullWidth className="flex items-center justify-center border border-[var(--color-border)] bg-white text-[var(--color-text)] hover:bg-[rgba(0,0,0,0.03)]" asChild>
              <Link className="flex items-center justify-center h-9" href="/auth/register">
                회원가입
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <PageHeader title="내 정보" />
      <section className="space-y-4 rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-6 shadow-[0_16px_40px_rgba(0,0,0,0.04)]">
        <div>
          <p className="text-sm text-[var(--color-muted)]">닉네임</p>
          <p className="text-lg font-semibold text-[var(--color-text)]">{user.nickname}</p>
        </div>
        <div>
          <p className="text-sm text-[var(--color-muted)]">이메일</p>
          <p className="text-lg font-semibold text-[var(--color-text)]">{user.email}</p>
        </div>
        <div className="flex gap-3 pt-3">
          <Button variant="secondary" fullWidth className="flex-1" asChild>
            <Link href="/posts?filter=me">내가 쓴 글</Link>
          </Button>
          <Button variant="ghost" className="flex-1 border border-[var(--color-border)]" onClick={() => logout()}>
            로그아웃
          </Button>
        </div>
      </section>
    </div>
  );
};

export default ProfileScreen;
