const AdDetailsSkeleton = () => {
  return (
    <div className="min-h-screen bg-[#0b0b0f] px-4 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="h-8 w-32 animate-pulse rounded bg-white/5" />

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="aspect-[4/3] animate-pulse rounded-3xl bg-white/5" />

          <div className="space-y-4">
            <div className="h-10 w-3/4 animate-pulse rounded bg-white/5" />
            <div className="h-6 w-1/2 animate-pulse rounded bg-white/5" />
            <div className="h-32 animate-pulse rounded bg-white/5" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdDetailsSkeleton;
