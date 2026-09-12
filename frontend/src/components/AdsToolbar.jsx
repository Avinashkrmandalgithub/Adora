import { SlidersHorizontal } from "lucide-react";

const AdsToolbar = ({ totalAds, loading, sort, setSort, onOpenFilters }) => {
  return (
    <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        {!loading && (
          <p className="text-xs text-zinc-500 sm:text-sm">
            <span className="font-medium text-zinc-400">{totalAds}</span>{" "}
            {totalAds === 1 ? "listing" : "listings"} found
          </p>
        )}

        {loading && (
          <div className="h-4 w-28 animate-pulse rounded bg-white/5" />
        )}
      </div>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenFilters}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs font-medium text-zinc-300 transition hover:border-violet-500/30 hover:bg-violet-500/[0.06] hover:text-white lg:hidden"
        >
          <SlidersHorizontal size={15} />
          Filters
        </button>

        <div className="flex items-center gap-2">
          <span className="hidden text-xs text-zinc-600 sm:inline">
            Sort by
          </span>

          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            aria-label="Sort listings"
            className="cursor-pointer rounded-xl border border-white/10 bg-[#111114] px-3 py-2.5 text-xs font-medium text-zinc-300 outline-none transition hover:border-white/20 focus:border-violet-500/40 focus:ring-1 focus:ring-violet-500/20"
          >
            <option value="newest">Newest First</option>

            <option value="oldest">Oldest First</option>

            <option value="updated">Recently Updated</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default AdsToolbar;
