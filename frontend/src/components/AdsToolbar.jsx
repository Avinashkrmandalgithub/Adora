import { SlidersHorizontal } from "lucide-react";

const AdsToolbar = ({ totalAds, loading, sort, setSort, onOpenFilters }) => {
  return (
    <div className="flex flex-col gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs font-medium text-zinc-400">
          {!loading && (
            <span>
              Showing <strong className="text-white">{totalAds}</strong>{" "}
              listings
            </span>
          )}
        </p>
      </div>

      <div className="flex items-center gap-3">
        {/* Mobile Filters Button */}
        <button
          type="button"
          onClick={onOpenFilters}
          className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs text-zinc-300 transition hover:bg-white/10 hover:text-white lg:hidden"
        >
          <SlidersHorizontal size={14} />
          Filters
        </button>

        {/* Sort Select Dropdown */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-500">Sort:</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-xl border border-white/10 bg-[#111114] px-3 py-2 text-xs text-zinc-300 outline-none transition focus:border-violet-500/40"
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
