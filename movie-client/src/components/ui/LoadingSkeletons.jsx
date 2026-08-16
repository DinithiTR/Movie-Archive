export function HomeSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="skeleton h-72 w-full rounded-none bg-ink-800" />
      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
        {Array.from({ length: 12 }).map((_, index) => (
          <div key={index}>
            <div className="skeleton aspect-[2/3] rounded-none bg-ink-800" />
            <div className="skeleton mt-3 h-4 w-4/5 rounded-none bg-ink-800" />
            <div className="skeleton mt-2 h-3 w-2/5 rounded-none bg-ink-800" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function DetailsSkeleton() {
  return (
    <div>
      <div className="skeleton h-[26rem] rounded-none bg-ink-800" />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[18rem_1fr] lg:px-8">
        <div className="skeleton aspect-[2/3] rounded-none bg-ink-800" />
        <div>
          <div className="skeleton h-8 w-2/3 rounded-none bg-ink-800" />
          <div className="skeleton mt-4 h-4 w-1/2 rounded-none bg-ink-800" />
          <div className="skeleton mt-8 h-32 w-full rounded-none bg-ink-800" />
        </div>
      </div>
    </div>
  );
}
