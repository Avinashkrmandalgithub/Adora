import { useState } from "react";

import {
  ChevronDown,
  ChevronRight,
  Search,
  SlidersHorizontal,
  X,
  Plus,
  Minus,
  UserRound,
  Flag,
  Sparkles,
  Scissors,
  BriefcaseBusiness,
  UsersRound,
  MapPinned,
} from "lucide-react";

/* =========================================================
   FILTER CONFIG
========================================================= */

const FILTER_CONFIG = {
  profileType: {
    label: "Profile Type",
    description: "Choose a profile type",
    icon: UserRound,
    options: ["Individual", "Professional", "Business"],
  },

  nationality: {
    label: "Nationality",
    description: "Choose nationality",
    icon: Flag,
    options: ["Indian", "Other"],
  },

  appearance: {
    label: "Appearance",
    description: "Choose appearance",
    icon: Sparkles,
    options: ["Slim", "Average", "Athletic", "Curvy"],
  },

  hair: {
    label: "Hair",
    description: "Choose hair type",
    icon: Scissors,
    options: ["Black", "Brown", "Blonde", "Other"],
  },

  services: {
    label: "Services",
    description: "Available services",
    icon: BriefcaseBusiness,
    options: ["Available Now", "Appointment", "Online", "In Person"],
  },

  availableFor: {
    label: "Available For",
    description: "Choose availability",
    icon: UsersRound,
    options: ["Men", "Women", "Couples", "Everyone"],
  },

  placeOfService: {
    label: "Place of Service",
    description: "Choose service location",
    icon: MapPinned,
    options: ["At Location", "Client Location", "Hotel", "Online"],
  },
};

const SearchModal = ({
  open,
  onClose,
  filters,
  updateFilter,
  availableCities,
  states,
  categories,
  onSearch,
  onClear,
}) => {
  const [openFilter, setOpenFilter] = useState(null);

  if (!open) {
    return null;
  }

  /* =========================================================
     TOGGLE FILTER
  ========================================================= */

  const toggleFilter = (filterName) => {
    setOpenFilter((current) => (current === filterName ? null : filterName));
  };

  /* =========================================================
     RENDER FILTER
  ========================================================= */

  const renderFilter = (key) => {
    const config = FILTER_CONFIG[key];

    if (!config) {
      return null;
    }

    const Icon = config.icon;
    const isOpen = openFilter === key;

    return (
      <div key={key} className="border-b border-white/10 last:border-b-0">
        {/* Filter Header */}

        <button
          type="button"
          onClick={() => toggleFilter(key)}
          className="group flex w-full items-center justify-between py-4 text-left"
        >
          <div className="flex items-center gap-3">
            {/* Icon */}

            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
                isOpen
                  ? "bg-violet-500/15 text-violet-400"
                  : "bg-white/[0.04] text-zinc-500 group-hover:bg-violet-500/10 group-hover:text-violet-400"
              }`}
            >
              <Icon size={17} />
            </div>

            {/* Text */}

            <div>
              <p className="text-sm font-medium text-zinc-200">
                {config.label}
              </p>

              <p className="mt-0.5 text-xs text-zinc-600">
                {config.description}
              </p>
            </div>
          </div>

          {/* Arrow */}

          {isOpen ? (
            <Minus size={18} className="text-violet-400" />
          ) : (
            <ChevronRight
              size={18}
              className="text-zinc-600 transition group-hover:text-violet-400"
            />
          )}
        </button>

        {/* Options */}

        {isOpen && (
          <div className="flex flex-wrap gap-2 pb-5 pl-12">
            {config.options.map((option) => {
              const selected = filters[key] === option;

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => updateFilter(key, option)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                    selected
                      ? "border-violet-400 bg-violet-500/15 text-violet-300 shadow-lg shadow-violet-500/10"
                      : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-violet-400/30 hover:bg-violet-500/10 hover:text-white"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-md"
      onMouseDown={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#111114] shadow-2xl shadow-black/50"
        onMouseDown={(e) => e.stopPropagation()}
      >
        {/* =================================================
            HEADER
        ================================================= */}

        <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
              <Search size={19} />
            </div>

            <div>
              <h2 className="text-base font-bold text-white">Search</h2>

              <p className="text-xs text-zinc-500">
                Find listings across India
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-zinc-500 transition hover:bg-white/5 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* =================================================
            FORM
        ================================================= */}

        <form onSubmit={onSearch} className="flex min-h-0 flex-1 flex-col">
          {/* Scrollable content */}

          <div className="min-h-0 flex-1 overflow-y-auto">
            <div className="space-y-5 p-5 sm:p-6">
              {/* =================================================
                  CATEGORY + KEYWORD
              ================================================= */}

              <div className="grid gap-4 sm:grid-cols-2">
                {/* Category */}

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Category
                  </label>

                  <div className="relative">
                    <select
                      value={filters.category}
                      onChange={(e) => updateFilter("category", e.target.value)}
                      className="w-full appearance-none rounded-xl border border-white/10 bg-[#18181c] px-4 py-3 text-sm text-white outline-none transition focus:border-violet-400/40"
                    >
                      <option value="">All categories</option>

                      {categories.map((category) => (
                        <option key={category.name} value={category.name}>
                          {category.name}
                        </option>
                      ))}
                    </select>

                    <ChevronDown
                      size={16}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500"
                    />
                  </div>
                </div>

                {/* Keyword */}

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Keyword
                  </label>

                  <div className="relative">
                    <Search
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600"
                    />

                    <input
                      type="text"
                      value={filters.keyword}
                      onChange={(e) => updateFilter("keyword", e.target.value)}
                      placeholder="Search here..."
                      className="w-full rounded-xl border border-white/10 bg-[#18181c] py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-violet-400/40"
                    />
                  </div>
                </div>
              </div>

              {/* =================================================
                  STATE + CITY
              ================================================= */}

              <div className="grid gap-4 sm:grid-cols-2">
                {/* State */}

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    State
                  </label>

                  <div className="relative">
                    <select
                      value={filters.state}
                      onChange={(e) => updateFilter("state", e.target.value)}
                      className="w-full appearance-none rounded-xl border border-white/10 bg-[#18181c] px-4 py-3 text-sm text-white outline-none focus:border-violet-400/40"
                    >
                      <option value="">All states</option>

                      {states.map((state) => (
                        <option key={state} value={state}>
                          {state.replace(/([A-Z])/g, " $1").trim()}
                        </option>
                      ))}
                    </select>

                    <ChevronDown
                      size={16}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500"
                    />
                  </div>
                </div>

                {/* City */}

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    City
                  </label>

                  <div className="relative">
                    <select
                      value={filters.city}
                      onChange={(e) => updateFilter("city", e.target.value)}
                      className="w-full appearance-none rounded-xl border border-white/10 bg-[#18181c] px-4 py-3 text-sm text-white outline-none focus:border-violet-400/40"
                    >
                      <option value="">All cities</option>

                      {availableCities.map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>

                    <ChevronDown
                      size={16}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500"
                    />
                  </div>
                </div>
              </div>

              {/* =================================================
                  AREA
              ================================================= */}

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Area
                </label>

                <input
                  type="text"
                  value={filters.area}
                  onChange={(e) => updateFilter("area", e.target.value)}
                  placeholder="Enter area or locality..."
                  className="w-full rounded-xl border border-white/10 bg-[#18181c] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-violet-400/40"
                />
              </div>

              {/* =================================================
                  FILTERS
              ================================================= */}

              <div className="rounded-2xl border border-white/10 bg-white/[0.02]">
                {/* Filters Header */}

                <div className="flex items-center gap-3 border-b border-white/10 px-4 py-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/10">
                    <SlidersHorizontal size={17} className="text-violet-400" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">Filters</p>

                    <p className="text-xs text-zinc-600">Refine your search</p>
                  </div>
                </div>

                {/* Filter List */}

                <div className="px-4">
                  {renderFilter("profileType")}

                  {renderFilter("nationality")}

                  {renderFilter("appearance")}

                  {renderFilter("hair")}

                  {renderFilter("services")}

                  {renderFilter("availableFor")}

                  {renderFilter("placeOfService")}
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
              BOTTOM ACTION BAR
          ================================================= */}

          <div className="flex shrink-0 items-center justify-between border-t border-white/10 bg-[#0d0d10] px-5 py-4 sm:px-6">
            <button
              type="button"
              onClick={onClear}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-500 transition hover:bg-white/5 hover:text-white"
            >
              Clear all
            </button>

            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl bg-white px-7 py-3 text-sm font-bold text-black transition hover:bg-zinc-200"
            >
              <Search size={17} />
              Search
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SearchModal;
