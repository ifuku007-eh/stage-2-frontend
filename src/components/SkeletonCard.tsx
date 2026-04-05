export function MovieCardSkeleton() {
  return (
    <div className="rounded-xl overflow-hidden bg-card border border-border/50 flex flex-col">
      {/* Poster skeleton */}
      <div className="aspect-[2/3] skeleton" />
      {/* Info skeleton */}
      <div className="p-3 flex flex-col gap-2">
        <div className="h-4 skeleton rounded w-4/5" />
        <div className="h-3 skeleton rounded w-1/3" />
        <div className="h-3 skeleton rounded w-full mt-1" />
        <div className="h-3 skeleton rounded w-3/4" />
      </div>
    </div>
  )
}

export function GridSkeleton({ count = 20 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <MovieCardSkeleton key={i} />
      ))}
    </div>
  )
}
