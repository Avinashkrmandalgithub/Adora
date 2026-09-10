const AdsSkeleton = ({ count = 6 }) => {
  return (
    <div className="mt-8 space-y-4">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl border border-white/6 bg-white/2"
        >
          <div className="flex flex-col sm:flex-row">
            <div className="h-64 w-full animate-pulse bg-white/5 sm:h-48 sm:w-56 lg:w-64" />

            <div className="flex flex-1 flex-col gap-4 p-5">
              <div className="h-3 w-20 animate-pulse rounded bg-white/5" />

              <div className="h-5 w-3/4 animate-pulse rounded bg-white/5" />

              <div className="h-4 w-full animate-pulse rounded bg-white/5" />

              <div className="h-4 w-5/6 animate-pulse rounded bg-white/5" />

              <div className="mt-auto h-3 w-32 animate-pulse rounded bg-white/5" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdsSkeleton;
