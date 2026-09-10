import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useParams, useSearchParams } from "react-router-dom";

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

  // ---------------------------------------------------------
  // SEO ROUTE RESOLUTION
  // ---------------------------------------------------------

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

  // ---------------------------------------------------------
  // MAIN STATE
  // ---------------------------------------------------------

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

  // ---------------------------------------------------------
  // SEARCH MODAL
  // ---------------------------------------------------------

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

  // ---------------------------------------------------------
  // PAGINATION
  // ---------------------------------------------------------

  const [pagination, setPagination] = useState({
    currentPage: 1,
    perPage: 8,
    totalAds: 0,
    totalPages: 1,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  // ---------------------------------------------------------
  // LOCATION DATA
  // ---------------------------------------------------------

  const states = useMemo(() => Object.keys(indianLocations), []);

  const availableCities = useMemo(() => {
    if (!filters.state) {
      return [...new Set(Object.values(indianLocations).flat())];
    }

    return indianLocations[filters.state] || [];
  }, [filters.state]);

  // ---------------------------------------------------------
  // FILTER UPDATE
  // ---------------------------------------------------------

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

  // ---------------------------------------------------------
  // FETCH ADS
  // ---------------------------------------------------------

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

  // ---------------------------------------------------------
  // INITIAL LOAD
  // ---------------------------------------------------------

  useEffect(() => {
    fetchAds({
      currentSearch: search,
      currentCategory: category,
      currentState: state,
      currentCity: city,
      currentPage: page,
      currentSort: sort,
    });

    // Run once on initial page load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------------------------------------------------------
  // MODAL SEARCH
  // ---------------------------------------------------------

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

    fetchAds({
      currentSearch: newSearch,
      currentCategory: newCategory,
      currentState: newState,
      currentCity: newCity,
      currentPage: 1,
      currentSort: sort,
    });
  };

  // ---------------------------------------------------------
  // CLEAR FILTERS
  // ---------------------------------------------------------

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

  // ---------------------------------------------------------
  // SORT
  // ---------------------------------------------------------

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

  // ---------------------------------------------------------
  // PAGINATION
  // ---------------------------------------------------------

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

  // ---------------------------------------------------------
  // PROMOTION
  // ---------------------------------------------------------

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

  // ---------------------------------------------------------
  // PAGE CONTENT
  // ---------------------------------------------------------

  const pageTitle =
    resolvedCategory && resolvedCity
      ? `${resolvedCategory} in ${resolvedCity}`
      : resolvedCategory
        ? `${resolvedCategory} Listings`
        : resolvedCity
          ? `Listings in ${resolvedCity}`
          : "Discover Listings";

  // ---------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      {/* Search Modal */}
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

      {/* Search Header */}
      {/* <section className="border-b border-white/[0.06] bg-[#0d0d10]">
        <div className="mx-auto max-w-5xl px-4 py-7 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />

            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-violet-400">
              Adora India
            </span>
          </div>

          <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
            {pageTitle}
          </h1>

          <button
            type="button"
            onClick={() => setSearchModalOpen(true)}
            className="group mt-6 flex h-14 w-full items-center rounded-2xl border border-white/10 bg-[#111115] px-5 text-left shadow-lg shadow-black/20 transition hover:border-violet-500/30 hover:bg-[#15151a]"
          >
            <Search
              size={20}
              className="mr-3 shrink-0 text-zinc-500 transition group-hover:text-violet-400"
            />

            <span className="flex-1 truncate text-sm text-zinc-500">
              {search || "Search by city, category or keyword..."}
            </span>

            <span className="hidden rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-black transition hover:bg-zinc-200 sm:block">
              Search
            </span>
          </button>
        </div>
      </section> */}

      {/* Main */}
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Toolbar */}
        <AdsToolbar
          totalAds={pagination.totalAds}
          loading={loading}
          sort={sort}
          setSort={handleSortChange}
          onOpenFilters={() => setSearchModalOpen(true)}
        />

        {/* Active Filters */}
        <ActiveFilters
          search={search}
          category={category}
          state={state}
          city={city}
          onClear={handleClearFilters}
        />

        {/* Listings */}
        {loading ? (
          <AdsSkeleton count={6} />
        ) : ads.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-white/[0.07] bg-white/[0.02] px-6 py-20 text-center">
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
          <div className="mt-8 space-y-4">
            {ads.map((ad) => (
              <AdListItem key={ad._id} ad={ad} promotion={getPromotion(ad)} />
            ))}
          </div>
        )}

        {/* Pagination */}
        <Pagination pagination={pagination} onPageChange={handlePageChange} />
      </main>
    </div>
  );
};

export default Ads;
