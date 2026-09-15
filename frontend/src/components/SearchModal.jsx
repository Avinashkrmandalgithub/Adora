import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Search,
  SlidersHorizontal,
  X,
  Minus,
  UsersRound,
  MapPinned,
  BriefcaseBusiness,
  MapPin,
  Loader2,
} from "lucide-react";

import { searchLocations } from "../services/location.service";

const FILTER_CONFIG = {
  services: {
    label: "Services",
    description: "Choose available services",
    icon: BriefcaseBusiness,
    options: [
      "Massage",
      "Oral",
      "Full Service",
      "Role Play",
      "BDSM",
      "Dinner Date",
      "Companionship",
      "French Kissing",
      "Cuddling",
      "Striptease",
      "Other",
    ],
  },

  attentionTo: {
    label: "Available For",
    description: "Choose who the listing is available for",
    icon: UsersRound,
    options: ["Men", "Women", "Couples", "Everyone", "Other"],
  },

  placeOfService: {
    label: "Place of Service",
    description: "Choose where the service is available",
    icon: MapPinned,
    options: ["Hotel", "Home", "Office", "Outcall", "Incall", "Other"],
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

  const [locationQuery, setLocationQuery] = useState("");
  const [locationSuggestions, setLocationSuggestions] = useState([]);
  const [locationLoading, setLocationLoading] = useState(false);
  const [showLocationSuggestions, setShowLocationSuggestions] =
    useState(false);

  const locationRef = useRef(null);
  const searchTimeoutRef = useRef(null);

  /*
   * Sync location input with current filters
   */
  useEffect(() => {
    if (!open) return;

    const currentLocation =
      filters.area ||
      filters.city ||
      filters.state ||
      "";

    setLocationQuery(currentLocation);
  }, [
    open,
    filters.area,
    filters.city,
    filters.state,
  ]);

  /*
   * Close suggestions when clicking outside
   */
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        locationRef.current &&
        !locationRef.current.contains(event.target)
      ) {
        setShowLocationSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  /*
   * Cleanup debounce timer
   */
  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, []);

  if (!open) {
    return null;
  }

  const toggleFilter = (filterName) => {
    setOpenFilter((current) =>
      current === filterName ? null : filterName,
    );
  };

  /*
   * Normalize location API response
   */
  const normalizeLocation = (location) => {
    if (!location) {
      return null;
    }

    if (typeof location === "string") {
      return {
        city: location,
        state: "",
        area: "",
        country: "",
        name: location,
      };
    }

    const city = location.city || "";
    const state = location.state || "";
    const area = location.area || "";
    const country = location.country || "";

    const name =
      location.name ||
      location.label ||
      [area, city, state]
        .filter(Boolean)
        .join(", ");

    return {
      city,
      state,
      area,
      country,
      name,
    };
  };

  /*
   * Search locations
   */
  const handleLocationChange = (event) => {
    const value = event.target.value;

    setLocationQuery(value);
    setShowLocationSuggestions(true);

    /*
     * User changed the selected location.
     * Clear old structured filters until a suggestion is selected.
     */
    updateFilter("city", "");
    updateFilter("state", "");
    updateFilter("area", "");

    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    if (!value.trim()) {
      setLocationSuggestions([]);
      setShowLocationSuggestions(false);
      return;
    }

    if (value.trim().length < 2) {
      setLocationSuggestions([]);
      return;
    }

    searchTimeoutRef.current = setTimeout(async () => {
      try {
        setLocationLoading(true);

        const response = await searchLocations(value.trim());

        const payload = response?.data;

        /*
         * Supports:
         *
         * { data: [...] }
         * { locations: [...] }
         * { data: { locations: [...] } }
         */
        const rawLocations =
          Array.isArray(payload)
            ? payload
            : Array.isArray(payload?.locations)
              ? payload.locations
              : Array.isArray(payload?.data)
                ? payload.data
                : Array.isArray(payload?.data?.locations)
                  ? payload.data.locations
                  : [];

        const normalized = rawLocations
          .map(normalizeLocation)
          .filter(Boolean)
          .filter((location) => location.name);

        /*
         * Remove duplicate locations
         */
        const unique = normalized.filter(
          (location, index, array) => {
            const key = [
              location.area,
              location.city,
              location.state,
            ]
              .filter(Boolean)
              .join("|")
              .toLowerCase();

            return (
              index ===
              array.findIndex((item) => {
                const itemKey = [
                  item.area,
                  item.city,
                  item.state,
                ]
                  .filter(Boolean)
                  .join("|")
                  .toLowerCase();

                return itemKey === key;
              })
            );
          },
        );

        setLocationSuggestions(unique.slice(0, 8));
      } catch (error) {
        console.error("Location search error:", error);
        setLocationSuggestions([]);
      } finally {
        setLocationLoading(false);
      }
    }, 300);
  };

  /*
   * Select location suggestion
   */
  const handleLocationSelect = (location) => {
    const selected = normalizeLocation(location);

    if (!selected) return;

    setLocationQuery(selected.name);
    setShowLocationSuggestions(false);
    setLocationSuggestions([]);

    updateFilter("state", selected.state || "");
    updateFilter("city", selected.city || "");
    updateFilter("area", selected.area || "");
  };

  /*
   * Clear location
   */
  const clearLocation = () => {
    setLocationQuery("");
    setLocationSuggestions([]);
    setShowLocationSuggestions(false);

    updateFilter("state", "");
    updateFilter("city", "");
    updateFilter("area", "");
  };

  /*
   * Render optional filter
   */
  const renderFilter = (key) => {
    const config = FILTER_CONFIG[key];

    if (!config) {
      return null;
    }

    const Icon = config.icon;
    const isOpen = openFilter === key;

    return (
      <div
        key={key}
        className="border-b border-white/10 last:border-b-0"
      >
        <button
          type="button"
          onClick={() => toggleFilter(key)}
          className="group flex w-full items-center justify-between py-4 text-left"
        >
          <div className="flex items-center gap-3">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
                isOpen
                  ? "bg-violet-500/15 text-violet-400"
                  : "bg-white/4 text-zinc-500 group-hover:bg-violet-500/10 group-hover:text-violet-400"
              }`}
            >
              <Icon size={17} />
            </div>

            <div>
              <p className="text-sm font-medium text-zinc-200">
                {config.label}
              </p>

              <p className="mt-0.5 text-xs text-zinc-600">
                {config.description}
              </p>
            </div>
          </div>

          {isOpen ? (
            <Minus
              size={18}
              className="text-violet-400"
            />
          ) : (
            <ChevronRight
              size={18}
              className="text-zinc-600 transition group-hover:text-violet-400"
            />
          )}
        </button>

        {isOpen && (
          <div className="flex flex-wrap gap-2 pb-5 pl-12">
            {config.options.map((option) => {
              const selected = filters[key] === option;

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() =>
                    updateFilter(
                      key,
                      selected ? "" : option,
                    )
                  }
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                    selected
                      ? "border-violet-400 bg-violet-500/15 text-violet-300 shadow-lg shadow-violet-500/10"
                      : "border-white/10 bg-white/3 text-zinc-400 hover:border-violet-400/30 hover:bg-violet-500/10 hover:text-white"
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
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-md"
      onMouseDown={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#111114] shadow-2xl shadow-black/50"
        onMouseDown={(event) => event.stopPropagation()}
      >
        {/* HEADER */}
        <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
              <Search size={19} />
            </div>

            <div>
              <h2 className="text-base font-bold text-white">
                Search Listings
              </h2>

              <p className="text-xs text-zinc-500">
                Find listings by location, category or keyword
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-zinc-500 transition hover:bg-white/5 hover:text-white"
            aria-label="Close search"
          >
            <X size={20} />
          </button>
        </div>

        {/* FORM */}
        <form
          onSubmit={onSearch}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="min-h-0 flex-1 overflow-y-auto">
            <div className="space-y-5 p-5 sm:p-6">

              {/* =========================================
                  LOCATION FIRST
              ========================================= */}
              <div ref={locationRef}>
                <div className="mb-2 flex items-center justify-between">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Location
                  </label>

                  <span className="text-[11px] text-zinc-700">
                    Search by city, area or state
                  </span>
                </div>

                <div className="relative">
                  <MapPin
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-400"
                  />

                  <input
                    type="text"
                    value={locationQuery}
                    onChange={handleLocationChange}
                    onFocus={() => {
                      if (locationSuggestions.length > 0) {
                        setShowLocationSuggestions(true);
                      }
                    }}
                    placeholder="Where are you looking?"
                    autoComplete="off"
                    className="w-full rounded-2xl border border-white/10 bg-[#18181c] py-4 pl-12 pr-12 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-violet-400/50 focus:ring-2 focus:ring-violet-500/10"
                  />

                  {locationLoading ? (
                    <Loader2
                      size={18}
                      className="absolute right-4 top-1/2 -translate-y-1/2 animate-spin text-violet-400"
                    />
                  ) : locationQuery ? (
                    <button
                      type="button"
                      onClick={clearLocation}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-zinc-600 transition hover:bg-white/5 hover:text-white"
                      aria-label="Clear location"
                    >
                      <X size={16} />
                    </button>
                  ) : null}

                  {/* LOCATION SUGGESTIONS */}
                  {showLocationSuggestions && (
                    <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl border border-white/10 bg-[#18181c] shadow-2xl shadow-black/50">
                      {locationLoading ? (
                        <div className="flex items-center gap-3 px-4 py-4 text-sm text-zinc-500">
                          <Loader2
                            size={16}
                            className="animate-spin text-violet-400"
                          />

                          Searching locations...
                        </div>
                      ) : locationSuggestions.length > 0 ? (
                        <div className="max-h-72 overflow-y-auto py-2">
                          {locationSuggestions.map(
                            (location, index) => (
                              <button
                                key={`${location.name}-${index}`}
                                type="button"
                                onClick={() =>
                                  handleLocationSelect(
                                    location,
                                  )
                                }
                                className="flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-white/5"
                              >
                                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                                  <MapPin size={16} />
                                </div>

                                <div className="min-w-0">
                                  <p className="truncate text-sm font-medium text-zinc-200">
                                    {location.name}
                                  </p>

                                  <p className="mt-0.5 truncate text-xs text-zinc-600">
                                    {[
                                      location.area,
                                      location.city,
                                      location.state,
                                    ]
                                      .filter(Boolean)
                                      .join(", ")}
                                  </p>
                                </div>
                              </button>
                            ),
                          )}
                        </div>
                      ) : locationQuery.trim().length >= 2 ? (
                        <div className="px-4 py-6 text-center">
                          <MapPin
                            size={20}
                            className="mx-auto mb-2 text-zinc-700"
                          />

                          <p className="text-sm text-zinc-400">
                            No locations found
                          </p>

                          <p className="mt-1 text-xs text-zinc-600">
                            Try another city, area or state
                          </p>
                        </div>
                      ) : (
                        <div className="px-4 py-4 text-xs text-zinc-600">
                          Type at least 2 characters
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* POPULAR LOCATIONS */}
                {!locationQuery &&
                  availableCities?.length > 0 && (
                    <div className="pt-3">
                      <p className="mb-2.5 text-xs text-zinc-600">
                        Popular locations
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {availableCities
                          .slice(0, 6)
                          .map((city) => (
                            <button
                              key={city}
                              type="button"
                              onClick={() => {
                                setLocationQuery(city);
                                updateFilter(
                                  "city",
                                  city,
                                );
                                updateFilter(
                                  "state",
                                  "",
                                );
                                updateFilter(
                                  "area",
                                  "",
                                );
                              }}
                              className="rounded-full border border-white/10 bg-white/3 px-3.5 py-2 text-xs font-medium text-zinc-400 transition hover:border-violet-400/30 hover:bg-violet-500/10 hover:text-violet-300"
                            >
                              {city}
                            </button>
                          ))}
                      </div>
                    </div>
                  )}
              </div>

              {/* =========================================
                  CATEGORY SECOND
              ========================================= */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Category
                </label>

                <div className="relative">
                  <select
                    value={filters.category || ""}
                    onChange={(event) =>
                      updateFilter(
                        "category",
                        event.target.value,
                      )
                    }
                    className="w-full appearance-none rounded-2xl border border-white/10 bg-[#18181c] px-4 py-4 pr-11 text-sm text-white outline-none transition focus:border-violet-400/40 focus:ring-2 focus:ring-violet-500/10"
                  >
                    <option value="">
                      All categories
                    </option>

                    {categories.map((category) => (
                      <option
                        key={category.name}
                        value={category.name}
                      >
                        {category.name}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={17}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500"
                  />
                </div>
              </div>

              {/* =========================================
                  KEYWORD THIRD
              ========================================= */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Keyword
                </label>

                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600"
                  />

                  <input
                    type="text"
                    value={filters.keyword || ""}
                    onChange={(event) =>
                      updateFilter(
                        "keyword",
                        event.target.value,
                      )
                    }
                    placeholder="Search name, title or keyword..."
                    className="w-full rounded-2xl border border-white/10 bg-[#18181c] py-4 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-violet-400/40 focus:ring-2 focus:ring-violet-500/10"
                  />
                </div>
              </div>

              {/* =========================================
                  MORE FILTERS
              ========================================= */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.02]">
                <div className="flex items-center gap-3 border-b border-white/10 px-4 py-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/10">
                    <SlidersHorizontal
                      size={17}
                      className="text-violet-400"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">
                      More Filters
                    </p>

                    <p className="text-xs text-zinc-600">
                      Optional filters for more precise results
                    </p>
                  </div>
                </div>

                <div className="px-4">
                  {renderFilter("services")}
                  {renderFilter("attentionTo")}
                  {renderFilter("placeOfService")}
                </div>
              </div>
            </div>
          </div>

          {/* FOOTER */}
          <div className="flex shrink-0 items-center justify-between border-t border-white/10 bg-[#0d0d10] px-5 py-4 sm:px-6">
            <button
              type="button"
              onClick={() => {
                setLocationQuery("");
                setLocationSuggestions([]);
                setShowLocationSuggestions(false);
                setOpenFilter(null);
                onClear();
              }}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-500 transition hover:bg-white/5 hover:text-white"
            >
              Clear all
            </button>

            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl bg-white px-7 py-3 text-sm font-bold text-black transition hover:bg-zinc-200"
            >
              <Search size={17} />
              Search Listings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SearchModal;
