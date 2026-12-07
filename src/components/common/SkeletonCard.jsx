export function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[3/4] bg-[#E8E2D6] w-full" />
      <div className="mt-4 space-y-2">
        <div className="h-3 bg-[#E8E2D6] w-24" />
        <div className="h-4 bg-[#E8E2D6] w-3/4" />
        <div className="h-3 bg-[#E8E2D6] w-16" />
      </div>
    </div>
  );
}
