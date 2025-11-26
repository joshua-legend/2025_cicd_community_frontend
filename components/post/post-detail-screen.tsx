"use client";

import { useState } from "react";
import useSWR from "swr";
import clsx from "clsx";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { TextArea } from "@/components/ui/textarea";
import { createComment, fetchPostDetail, type CommentItem } from "@/lib/posts";
import { useSession } from "@/hooks/use-session";
import { useRouter } from "next/navigation";

interface Props {
  postId: string;
}

export const PostDetailScreen = ({ postId }: Props) => {
  const router = useRouter();
  const { user } = useSession();
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);

  const {
    data: post,
    isLoading,
    mutate,
  } = useSWR(["post", postId], () => fetchPostDetail(postId));

  const handleSubmit = async () => {
    if (!user) {
      router.push("/auth/login");
      return;
    }

    if (!content.trim()) {
      setError("댓글을 입력해 주세요.");
      return;
    }

    try {
      setError(null);
      await createComment(postId, { content });
      setContent("");
      await mutate();
    } catch {
      setError("댓글 작성에 실패했습니다. 잠시 후 다시 시도해 주세요.");
    }
  };

  return (
    <div className="space-y-5 pb-32">
      <PageHeader title="게시글" backVisible />
      {isLoading ? (
        <div className="h-40 animate-pulse rounded-3xl bg-[rgba(0,0,0,0.04)]" />
      ) : post ? (
        <>
          <article className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-6 shadow-[0_16px_40px_rgba(0,0,0,0.04)]">
            <div className="flex items-center justify-between text-sm text-[var(--color-muted)]">
              <span>{post.authorNickname}</span>
              <time>{new Date(post.createdAt).toLocaleString("ko-KR")}</time>
            </div>
            <h1 className="mt-2 text-2xl font-semibold leading-tight text-[var(--color-text)]">
              {post.title}
            </h1>
            <p className="mt-4 whitespace-pre-line text-base leading-7 text-[var(--color-text)]">
              {post.content}
            </p>
          </article>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-[var(--color-text)]">
              댓글 {post.comments?.length ?? 0}
            </h2>
            <div className="space-y-3">
              {post.comments && post.comments.length > 0 ? (
                post.comments.map((comment) => (
                  <CommentCard key={comment.id} comment={comment} />
                ))
              ) : (
                <div className="rounded-3xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-10 text-center text-sm text-[var(--color-muted)]">
                  아직 댓글이 없습니다. 첫 댓글을 작성해 보세요!
                </div>
              )}
            </div>
          </section>
        </>
      ) : (
        <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-6 text-center text-sm text-red-600">
          게시글을 불러오지 못했습니다.
        </div>
      )}

      <div
        className={clsx(
          "fixed inset-x-0 bottom-[88px] z-30 mx-auto w-full max-w-[520px] px-5",
          "sm:bottom-4",
        )}
        style={{
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[0_20px_40px_rgba(0,0,0,0.15)]">
          <TextArea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="댓글을 남겨보세요"
            className="rounded-2xl"
            aria-label="댓글 입력"
            error={error ?? undefined}
          />
          <div className="mt-3 flex justify-end">
            <Button size="sm" onClick={handleSubmit}>
              등록
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

const CommentCard = ({ comment }: { comment: CommentItem }) => (
  <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4 shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
    <div className="flex items-center justify-between text-sm text-[var(--color-muted)]">
      <span>{comment.authorNickname}</span>
      <time>{new Date(comment.createdAt).toLocaleDateString("ko-KR")}</time>
    </div>
    <p className="mt-2 whitespace-pre-line text-[var(--color-text)]">
      {comment.content}
    </p>
  </div>
);

export default PostDetailScreen;

