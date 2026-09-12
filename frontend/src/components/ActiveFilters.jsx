import { X } from "lucide-react";

const FILTER_LABELS = {
  search: "Search",
  category: "Category",
  state: "State",
  city: "City",
  area: "Area",
  profileType: "Profile",
  nationality: "Nationality",
  appearance: "Appearance",
  hair: "Hair",
  services: "Services",
  attentionTo: "Available For",
  placeOfService: "Place",
};

const ActiveFilters = ({
  search,
  category,
  state,
  city,
  area,
  profileType,
  nationality,
  appearance,
  hair,
  services,
  attentionTo,
  placeOfService,
  onClear,
}) => {
  const activeFilters = [
    ["search", search],
    ["category", category],
    ["state", state],
    ["city", city],
    ["area", area],
    ["profileType", profileType],
    ["nationality", nationality],
    ["appearance", appearance],
    ["hair", hair],
    ["services", services],
    ["attentionTo", attentionTo],
    ["placeOfService", placeOfService],
  ].filter(([, value]) => typeof value === "string" && value.trim());

  if (!activeFilters.length) {
    return null;
  }

  return (
    <div className="mt-5 flex flex-wrap items-center gap-2">
      <span className="mr-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-zinc-600">
        Active
      </span>

      {activeFilters.map(([key, value]) => (
        <span
          key={key}
          className="inline-flex max-w-full items-center rounded-full border border-violet-500/20 bg-violet-500/[0.08] px-3 py-1.5 text-xs font-medium text-violet-300"
        >
          <span className="mr-1.5 text-violet-400/60">
            {FILTER_LABELS[key]}:
          </span>

          <span className="max-w-[180px] truncate sm:max-w-[260px]">
            {value}
          </span>
        </span>
      ))}

      <button
        type="button"
        onClick={onClear}
        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium text-zinc-500 transition hover:bg-white/[0.05] hover:text-white"
      >
        <X size={13} />
        Clear all
      </button>
    </div>
  );
};

export default ActiveFilters;
