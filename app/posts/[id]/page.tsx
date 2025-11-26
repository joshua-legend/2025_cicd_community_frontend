import MobileShell from "@/components/layout/mobile-shell";
import { PostDetailScreen } from "@/components/post/post-detail-screen";

interface Props {
  params: { id: string };
}

export default function PostDetailPage({ params }: Props) {
  return (
    <MobileShell>
      <PostDetailScreen postId={params.id} />
    </MobileShell>
  );
}

