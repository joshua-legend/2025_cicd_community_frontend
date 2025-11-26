"use client";

import useSWRInfinite from "swr/infinite";
import { PostsSkeleton } from "@/components/feed/posts-skeleton";
import { PostCard } from "@/components/feed/post-card";
import { Button } from "@/components/ui/button";
import { fetchPosts } from "@/lib/posts";

const PAGE_SIZE = 10;

export const PostsFeed = () => {
  const { data, setSize, isValidating, error } = useSWRInfinite(
    (index) => ["posts", index + 1, PAGE_SIZE],
    ([, page, limit]) => fetchPosts({ page, limit }),
    {
      revalidateFirstPage: true,
    },
  );

  const posts = data?.flatMap((page) => page.data) ?? [];
  const hasMore = data?.[data.length - 1]?.hasMore ?? false;

  if (error) {
    return (
      <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-6 text-center text-sm text-red-600">
        피드를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}

      {isValidating && posts.length === 0 ? <PostsSkeleton /> : null}

      {!isValidating && posts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-14 text-center text-[var(--color-muted)]">
          아직 게시글이 없습니다. 첫 글을 남겨보세요!
        </div>
      ) : null}

      {hasMore ? (
        <Button
          variant="secondary"
          fullWidth
          onClick={() => setSize((prev) => prev + 1)}
          isLoading={isValidating}
        >
          더 보기
        </Button>
      ) : posts.length > 0 ? (
        <p className="py-6 text-center text-sm text-[var(--color-muted)]">
          모든 글을 확인했어요 ✨
        </p>
      ) : null}
    </div>
  );
};

export default PostsFeed;

