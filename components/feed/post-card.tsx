import Link from "next/link";
import { MessageCircle } from "lucide-react";
import type { PostSummary } from "@/lib/posts";
import { TapScale } from "@/components/animations/tap-scale";

interface PostCardProps {
  post: PostSummary;
}

const formatRelativeTime = (value: string) => {
  const date = new Date(value);
  const diff = Date.now() - date.getTime();
  const minutes = Math.floor(diff / (1000 * 60));
  if (minutes < 1) return "방금 전";
  if (minutes < 60) return `${minutes}분 전`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}시간 전`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}일 전`;
  return date.toLocaleDateString("ko-KR", {
    month: "short",
    day: "numeric",
  });
};

export const PostCard = ({ post }: PostCardProps) => {
  return (
    <TapScale>
      <Link
        href={`/posts/${post.id}`}
        className="block rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 shadow-[0_12px_32px_rgba(0,0,0,0.04)] transition hover:-translate-y-[2px] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)]"
      >
        <div className="flex items-center justify-between text-sm text-[var(--color-muted)]">
          <span>{post.authorNickname}</span>
          <span>{formatRelativeTime(post.createdAt)}</span>
        </div>
        <h3 className="mt-2 text-lg font-semibold leading-tight text-[var(--color-text)]">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-[var(--color-muted)]">
          {post.contentPreview}
        </p>
        <div className="mt-4 flex items-center gap-1 text-sm font-medium text-[var(--color-muted)]">
          <MessageCircle size={18} />
          {post.commentCount}
        </div>
      </Link>
    </TapScale>
  );
};

export default PostCard;

