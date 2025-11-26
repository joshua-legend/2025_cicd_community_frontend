"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useSession } from "@/hooks/use-session";

interface Props {
  mode: "login" | "register";
}

export const AuthForm = ({ mode }: Props) => {
  const router = useRouter();
  const { login, register } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email || !password) {
      setError("이메일과 비밀번호를 입력해 주세요.");
      return;
    }
    try {
      setIsSubmitting(true);
      setError(null);
      if (mode === "login") {
        await login({ email, password });
      } else {
        const nickname =
          email.split("@")[0] || `user-${Math.floor(Math.random() * 1000)}`;
        await register({ email, password, nickname });
      }
      router.replace("/posts");
    } catch {
      setError("인증에 실패했습니다. 정보를 확인해 주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader title={mode === "login" ? "로그인" : "회원가입"} backVisible />
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="email"
          placeholder="이메일"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <Input
          type="password"
          placeholder="비밀번호"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        {error ? (
          <p className="text-sm font-medium text-[#ff4d4f]">{error}</p>
        ) : null}
        <Button type="submit" fullWidth isLoading={isSubmitting}>
          {mode === "login" ? "로그인" : "회원가입"}
        </Button>
      </form>
      <p className="text-center text-sm text-[var(--color-muted)]">
        {mode === "login" ? "계정이 없다면 " : "이미 계정이 있다면 "}
        <Link
          href={mode === "login" ? "/auth/register" : "/auth/login"}
          className="font-semibold text-[var(--color-accent)]"
        >
          {mode === "login" ? "회원가입" : "로그인"}
        </Link>
      </p>
    </div>
  );
};

export default AuthForm;

