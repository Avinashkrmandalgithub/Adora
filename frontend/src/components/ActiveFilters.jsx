import { X } from "lucide-react";

const ActiveFilters = ({ search, category, state, city, onClear }) => {
  const hasFilters = search || category || state || city;

  if (!hasFilters) {
    return null;
  }

  return (
    <div className="mt-5 flex flex-wrap items-center gap-2">
      {search && (
        <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1.5 text-xs text-violet-300">
          Search: {search}
        </span>
      )}

      {category && (
        <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1.5 text-xs text-violet-300">
          {category}
        </span>
      )}

      {state && (
        <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1.5 text-xs text-violet-300">
          {state}
        </span>
      )}

      {city && (
        <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1.5 text-xs text-violet-300">
          {city}
        </span>
      )}

      <button
        type="button"
        onClick={onClear}
        className="flex items-center gap-1 rounded-full px-2 py-1.5 text-xs text-zinc-500 transition hover:bg-white/5 hover:text-white"
      >
        <X size={13} />
        Clear
      </button>
    </div>
  );
};

export default ActiveFilters;
