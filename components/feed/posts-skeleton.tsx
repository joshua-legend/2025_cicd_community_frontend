export const PostsSkeleton = () => (
  <div className="space-y-3">
    {Array.from({ length: 3 }).map((_, index) => (
      <div
        key={index}
        className="h-32 animate-pulse rounded-3xl bg-[rgba(0,0,0,0.04)]"
      />
    ))}
  </div>
);

export default PostsSkeleton;

