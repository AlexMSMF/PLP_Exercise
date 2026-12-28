export function ProductCardSkeleton() {
  return (
    <div className="flex animate-pulse flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-4">
      <div className="h-48 rounded bg-zinc-200" />
      <div className="h-4 w-1/3 rounded bg-zinc-200" />
      <div className="h-6 rounded bg-zinc-200" />
      <div className="h-24 rounded bg-zinc-200" />
      <div className="h-6 w-1/2 rounded bg-zinc-200" />
    </div>
  );
}
