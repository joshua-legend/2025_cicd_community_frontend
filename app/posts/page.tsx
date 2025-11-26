import Link from "next/link";
import { PenSquare } from "lucide-react";
import MobileShell from "@/components/layout/mobile-shell";
import { PageHeader } from "@/components/layout/page-header";
import { PostsFeed } from "@/components/feed/posts-feed";
import { Button } from "@/components/ui/button";

export default function PostsPage() {
  return (
    <MobileShell>
      <div className="space-y-5">
        <PageHeader
          title="커뮤니티"
          rightSlot={
            <Button
              size="sm"
              className="flex items-center gap-2 bg-gradient-to-r from-[#ff2d55] via-[#ff7a7a] to-[#ffb347] px-4 text-sm font-semibold text-white shadow-[0_15px_30px_rgba(255,45,85,0.3)] hover:brightness-110"
              asChild
            >
              <Link href="/write">
                <PenSquare size={16} />
                글쓰기
              </Link>
            </Button>
          }
        />
        <PostsFeed />
      </div>
    </MobileShell>
  );
}
