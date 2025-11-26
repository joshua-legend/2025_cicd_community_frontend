"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Input } from "@/components/ui/input";
import { TextArea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { createPost } from "@/lib/posts";
import { useRequireAuth } from "@/hooks/use-require-auth";

export const WriteForm = () => {
  const router = useRouter();
  const { status } = useRequireAuth();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim()) {
      setError("제목을 입력해 주세요.");
      return;
    }
    if (!content.trim()) {
      setError("본문을 입력해 주세요.");
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);
      const post = await createPost({ title, content });
      router.replace(`/posts/${post.id}`);
    } catch {
      setError("게시글 작성에 실패했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (status === "loading") {
    return (
      <div className="space-y-4">
        <div className="h-12 animate-pulse rounded-full bg-[rgba(0,0,0,0.05)]" />
        <div className="h-40 animate-pulse rounded-3xl bg-[rgba(0,0,0,0.05)]" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <PageHeader title="글쓰기" backVisible />
      <div className="space-y-4">
        <Input
          placeholder="제목"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <TextArea
          placeholder="본문을 입력해 주세요"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          className="min-h-[260px]"
        />
        {error ? (
          <p className="text-sm font-medium text-[#ff4d4f]">{error}</p>
        ) : null}
        <div className="flex justify-end">
          <Button onClick={handleSubmit} isLoading={isSubmitting}>
            등록
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WriteForm;

