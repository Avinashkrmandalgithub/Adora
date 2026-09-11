import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronRight, MapPin, Search } from "lucide-react";
import { Link, useParams, useSearchParams } from "react-router-dom";

import api from "../services/api";

import SearchModal from "../components/SearchModal";
import AdListItem from "../components/AdListItem";
import AdsToolbar from "../components/AdsToolbar";
import ActiveFilters from "../components/ActiveFilters";
import AdsSkeleton from "../components/AdsSkeleton";
import Pagination from "../components/Pagination";

import {
  mainCategories,
  secondaryCategories,
  indianLocations,
} from "../data/categoriesData.js";

import { slugify } from "../utils/slugify";

const allCategories = [...mainCategories, ...secondaryCategories];

const Ads = () => {
  const { category: categorySlug, city: citySlug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);

  const resolvedCategory = useMemo(() => {
    if (!categorySlug) return "";

    const category = allCategories.find(
      (item) => slugify(item.name) === categorySlug.toLowerCase(),
    );

    return category?.name || "";
  }, [categorySlug]);

  const allCities = useMemo(
    () => [...new Set(Object.values(indianLocations).flat())],
    [],
  );

  const resolvedCity = useMemo(() => {
    if (!citySlug) return "";

    return (
      allCities.find((city) => slugify(city) === citySlug.toLowerCase()) || ""
    );
  }, [citySlug, allCities]);

  const resolvedState = useMemo(() => {
    if (!resolvedCity) return "";

    const stateEntry = Object.entries(indianLocations).find(([, cities]) =>
      cities.some((city) => city.toLowerCase() === resolvedCity.toLowerCase()),
    );

    return stateEntry?.[0] || "";
  }, [resolvedCity]);

  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState(searchParams.get("search") || "");

  const [category, setCategory] = useState(
    resolvedCategory || searchParams.get("category") || "",
  );

  const [state, setState] = useState(
    resolvedState || searchParams.get("state") || "",
  );

  const [city, setCity] = useState(
    resolvedCity || searchParams.get("city") || "",
  );

  const [sort, setSort] = useState(searchParams.get("sort") || "newest");

  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);

  const [searchModalOpen, setSearchModalOpen] = useState(false);

  const [filters, setFilters] = useState({
    category: resolvedCategory || searchParams.get("category") || "",
    keyword: searchParams.get("search") || "",
    state: resolvedState || searchParams.get("state") || "",
    city: resolvedCity || searchParams.get("city") || "",
    area: searchParams.get("area") || "",
    profileType: "",
    nationality: "",
    appearance: "",
    hair: "",
    services: "",
    availableFor: "",
    placeOfService: "",
  });

  const [pagination, setPagination] = useState({
    currentPage: 1,
    perPage: 8,
    totalAds: 0,
    totalPages: 1,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  const states = useMemo(() => Object.keys(indianLocations), []);

  const availableCities = useMemo(() => {
    if (!filters.state) {
      return [...new Set(Object.values(indianLocations).flat())];
    }

    return indianLocations[filters.state] || [];
  }, [filters.state]);

  const updateFilter = (key, value) => {
    setFilters((previous) => ({
      ...previous,
      [key]: value,
      ...(key === "state" ? { city: "" } : {}),
    }));

    switch (key) {
      case "category":
        setCategory(value);
        break;

      case "keyword":
        setSearch(value);
        break;

      case "state":
        setState(value);
        setCity("");
        break;

      case "city":
        setCity(value);
        break;

      default:
        break;
    }
  };

  const fetchAds = async ({
    currentSearch = search,
    currentCategory = category,
    currentState = state,
    currentCity = city,
    currentPage = page,
    currentSort = sort,
  } = {}) => {
    try {
      setLoading(true);

      const params = {
        page: currentPage,
        limit: 8,
        sort: currentSort,
      };

      if (currentSearch?.trim()) {
        params.search = currentSearch.trim();
      }

      if (currentCategory?.trim()) {
        params.category = currentCategory.trim();
      }

      if (currentState?.trim()) {
        params.state = currentState.trim();
      }

      if (currentCity?.trim()) {
        params.city = currentCity.trim();
      }

      const response = await api.get("/ads", {
        params,
      });

      setAds(response.data?.data || []);

      setPagination(
        response.data?.pagination || {
          currentPage: 1,
          perPage: 8,
          totalAds: 0,
          totalPages: 1,
          hasNextPage: false,
          hasPreviousPage: false,
        },
      );
    } catch (error) {
      console.error("Failed to fetch ads:", error);
      setAds([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAds({
      currentSearch: search,
      currentCategory: category,
      currentState: state,
      currentCity: city,
      currentPage: page,
      currentSort: sort,
    });

    // Initial page load only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleModalSearch = (event) => {
    event.preventDefault();

    const newSearch = filters.keyword.trim();
    const newCategory = filters.category.trim();
    const newState = filters.state.trim();
    const newCity = filters.city.trim();

    setSearch(newSearch);
    setCategory(newCategory);
    setState(newState);
    setCity(newCity);
    setPage(1);

    const params = {
      sort,
      page: 1,
    };

    if (newSearch) {
      params.search = newSearch;
    }

    if (newCategory) {
      params.category = newCategory;
    }

    if (newState) {
      params.state = newState;
    }

    if (newCity) {
      params.city = newCity;
    }

    setSearchParams(params);
    setSearchModalOpen(false);
    setCategoryMenuOpen(false);

    fetchAds({
      currentSearch: newSearch,
      currentCategory: newCategory,
      currentState: newState,
      currentCity: newCity,
      currentPage: 1,
      currentSort: sort,
    });
  };

  const handleClearFilters = () => {
    const emptyFilters = {
      category: "",
      keyword: "",
      state: "",
      city: "",
      area: "",
      profileType: "",
      nationality: "",
      appearance: "",
      hair: "",
      services: "",
      availableFor: "",
      placeOfService: "",
    };

    setFilters(emptyFilters);

    setSearch("");
    setCategory("");
    setState("");
    setCity("");
    setSort("newest");
    setPage(1);

    setSearchParams({});
    setSearchModalOpen(false);

    fetchAds({
      currentSearch: "",
      currentCategory: "",
      currentState: "",
      currentCity: "",
      currentPage: 1,
      currentSort: "newest",
    });
  };

  const handleSortChange = (value) => {
    setSort(value);
    setPage(1);

    const params = {
      sort: value,
      page: 1,
    };

    if (search.trim()) {
      params.search = search.trim();
    }

    if (category) {
      params.category = category;
    }

    if (state) {
      params.state = state;
    }

    if (city) {
      params.city = city;
    }

    setSearchParams(params);

    fetchAds({
      currentSearch: search,
      currentCategory: category,
      currentState: state,
      currentCity: city,
      currentPage: 1,
      currentSort: value,
    });
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);

    const params = new URLSearchParams(searchParams);

    params.set("page", String(newPage));

    setSearchParams(params);

    fetchAds({
      currentSearch: search,
      currentCategory: category,
      currentState: state,
      currentCity: city,
      currentPage: newPage,
      currentSort: sort,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const isPromotionActive = (expiresAt) => {
    return Boolean(expiresAt && new Date(expiresAt).getTime() > Date.now());
  };

  const getPromotion = (ad) => {
    const promotion = ad?.promotion;

    if (!promotion) return null;

    if (
      promotion.isSuperTop &&
      isPromotionActive(promotion.superTopExpiresAt)
    ) {
      return "SUPER TOP";
    }

    if (promotion.isTop && isPromotionActive(promotion.topExpiresAt)) {
      return "TOP";
    }

    if (promotion.isBoosted && isPromotionActive(promotion.boostExpiresAt)) {
      return "BOOST";
    }

    return null;
  };

  const pageTitle =
    resolvedCategory && resolvedCity
      ? `${resolvedCategory} in ${resolvedCity}`
      : resolvedCategory
        ? `${resolvedCategory} Listings`
        : resolvedCity
          ? `Listings in ${resolvedCity}`
          : "Discover Listings";

  const breadcrumbCategory = resolvedCategory || category || "All Listings";

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#09090b] text-white">
      <SearchModal
        open={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        filters={filters}
        updateFilter={updateFilter}
        availableCities={availableCities}
        states={states}
        categories={allCategories}
        onSearch={handleModalSearch}
        onClear={handleClearFilters}
      />

      <main className="mx-auto w-full max-w-6xl px-4 pb-12 pt-5 sm:px-6 sm:pt-7 lg:px-8">
        {/* Breadcrumb */}
        <div className="relative mb-4 flex items-center gap-1.5 text-xs sm:text-sm">
          <Link
            to="/"
            className="font-medium text-zinc-500 transition hover:text-violet-300"
          >
            Adora India
          </Link>

          <ChevronRight size={14} className="shrink-0 text-zinc-700" />

          <button
            type="button"
            onClick={() => setCategoryMenuOpen((previous) => !previous)}
            className={`group flex max-w-[70vw] items-center gap-1 rounded-lg px-1.5 py-1 font-semibold transition ${
              categoryMenuOpen
                ? "bg-violet-500/10 text-violet-300"
                : "text-zinc-300 hover:bg-white/[0.04] hover:text-white"
            }`}
          >
            <span className="truncate">{breadcrumbCategory}</span>

            <ChevronDown
              size={13}
              className={`shrink-0 transition-transform ${
                categoryMenuOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {resolvedCity && (
            <>
              <ChevronRight size={14} className="shrink-0 text-zinc-700" />

              <span className="flex min-w-0 items-center gap-1 text-zinc-500">
                <MapPin size={12} className="shrink-0 text-violet-400" />

                <span className="truncate">{resolvedCity}</span>
              </span>
            </>
          )}

          {categoryMenuOpen && (
            <div className="absolute left-0 top-[calc(100%+8px)] z-40 w-full max-w-[430px] overflow-hidden rounded-2xl border border-white/10 bg-[#111116]/98 p-2 shadow-2xl shadow-black/50 backdrop-blur-2xl sm:w-[430px]">
              <div className="px-3 pb-2 pt-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-violet-400">
                  Categories
                </p>

                <p className="mt-1 text-xs text-zinc-600">
                  Browse listings by category
                </p>
              </div>

              <Link
                to="/ads"
                onClick={() => setCategoryMenuOpen(false)}
                className="flex items-center justify-between rounded-xl px-3 py-3 text-sm text-zinc-400 transition hover:bg-white/[0.05] hover:text-white"
              >
                <span>All Listings</span>

                <ChevronRight size={14} className="text-zinc-700" />
              </Link>

              <div className="max-h-[320px] overflow-y-auto">
                {allCategories.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.name === resolvedCategory;

                  return (
                    <Link
                      key={item.name}
                      to={`/category/${slugify(item.name)}`}
                      onClick={() => setCategoryMenuOpen(false)}
                      className={`group flex items-center gap-3 rounded-xl px-3 py-3 transition ${
                        isActive
                          ? "bg-violet-500/10 text-violet-300"
                          : "text-zinc-400 hover:bg-white/[0.05] hover:text-white"
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          isActive
                            ? "bg-violet-500/15 text-violet-300"
                            : "bg-white/[0.04] text-zinc-500 group-hover:text-violet-300"
                        }`}
                      >
                        <Icon size={16} />
                      </span>

                      <span className="flex-1 truncate text-sm font-medium">
                        {item.name}
                      </span>

                      <ChevronRight
                        size={14}
                        className="text-zinc-700 transition group-hover:text-violet-400"
                      />
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Search */}
        <button
          type="button"
          onClick={() => setSearchModalOpen(true)}
          className="group flex w-full items-center rounded-2xl border border-white/10 bg-[#111115] px-3 py-2.5 text-left shadow-lg shadow-black/10 transition hover:border-violet-500/30 hover:bg-[#141419] sm:px-4"
        >
          <Search
            size={19}
            className="ml-1 shrink-0 text-zinc-500 transition group-hover:text-violet-400 sm:ml-2"
          />

          <span className="min-w-0 flex-1 truncate px-3 py-2 text-xs text-zinc-500 sm:px-4 sm:text-sm">
            {search || "Search by city, category or keyword..."}
          </span>

          <span className="hidden shrink-0 rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-black transition hover:bg-zinc-200 sm:block">
            Search
          </span>

          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300 sm:hidden">
            <Search size={17} />
          </span>
        </button>

        {/* Page heading */}
        <div className="mt-7 flex flex-col gap-2 sm:mt-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-violet-400 sm:text-xs">
              Adora India
            </p>

            <h1 className="mt-1.5 text-2xl font-black tracking-tight sm:text-3xl">
              {pageTitle}
            </h1>
          </div>

          {resolvedCity && (
            <div className="flex items-center gap-1.5 text-xs text-zinc-500">
              <MapPin size={14} className="text-violet-400" />
              {resolvedCity}
            </div>
          )}
        </div>

        {/* Toolbar */}
        <div className="mt-6">
          <AdsToolbar
            totalAds={pagination.totalAds}
            loading={loading}
            sort={sort}
            setSort={handleSortChange}
            onOpenFilters={() => setSearchModalOpen(true)}
          />
        </div>

        {/* Active filters */}
        <ActiveFilters
          search={search}
          category={category}
          state={state}
          city={city}
          onClear={handleClearFilters}
        />

        {/* Listings */}
        {loading ? (
          <div className="mt-6">
            <AdsSkeleton count={6} />
          </div>
        ) : ads.length === 0 ? (
          <div className="mt-6 rounded-3xl border border-white/[0.07] bg-white/[0.02] px-6 py-20 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10">
              <Search size={24} className="text-violet-400" />
            </div>

            <h2 className="mt-5 text-lg font-bold">No listings found</h2>

            <p className="mt-2 text-sm text-zinc-600">
              Try another search or change your filters.
            </p>

            <button
              type="button"
              onClick={handleClearFilters}
              className="mt-6 rounded-xl bg-white px-5 py-3 text-sm font-bold text-black transition hover:bg-zinc-200"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-4 sm:mt-7 sm:space-y-5">
            {ads.map((ad) => (
              <AdListItem key={ad._id} ad={ad} promotion={getPromotion(ad)} />
            ))}
          </div>
        )}

        <Pagination pagination={pagination} onPageChange={handlePageChange} />
      </main>
    </div>
  );
};

export default Ads;
