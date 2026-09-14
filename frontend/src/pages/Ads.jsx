import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronRight, MapPin, Search } from "lucide-react";
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";

import { getAds } from "../services/ad.service";
import SEO from "../components/SEO";
import SearchModal from "../components/SearchModal";
import AdListItem from "../components/AdListItem";
import AdsToolbar from "../components/AdsToolbar";
import ActiveFilters from "../components/ActiveFilters";
import AdsSkeleton from "../components/AdsSkeleton";
import Pagination from "../components/Pagination";
import AdsBottomSections from "../components/AdsBottomSections";
import Footer from "../components/Footer";

import {
  mainCategories,
  secondaryCategories,
  indianLocations,
} from "../data/categoriesData.js";

import { slugify } from "../utils/slugify";

const allCategories = [...mainCategories, ...secondaryCategories];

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
  attentionTo: "",
  placeOfService: "",
};

const DEFAULT_PAGINATION = {
  currentPage: 1,
  perPage: 8,
  totalAds: 0,
  totalPages: 1,
  hasNextPage: false,
  hasPreviousPage: false,
};

const PAGE_SIZE = 8;

const Ads = () => {
  const { category: categorySlug, city: citySlug } = useParams();

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState(emptyFilters);

  const [pagination, setPagination] = useState(DEFAULT_PAGINATION);

  const [reloadKey, setReloadKey] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    const updateCurrentTime = () => setCurrentTime(Date.now());

    updateCurrentTime();
    const intervalId = window.setInterval(updateCurrentTime, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  const allCities = useMemo(
    () => [...new Set(Object.values(indianLocations).flat())].sort(),
    [],
  );

  const resolvedCategory = useMemo(() => {
    if (!categorySlug) {
      return "";
    }

    const category = allCategories.find(
      (item) => slugify(item.name) === categorySlug.toLowerCase(),
    );

    return category?.name || "";
  }, [categorySlug]);

  const resolvedCity = useMemo(() => {
    if (!citySlug) {
      return "";
    }

    return (
      allCities.find((city) => slugify(city) === citySlug.toLowerCase()) || ""
    );
  }, [citySlug, allCities]);

  const resolvedState = useMemo(() => {
    if (!resolvedCity) {
      return "";
    }

    const stateEntry = Object.entries(indianLocations).find(([, cities]) =>
      cities.some((city) => city.toLowerCase() === resolvedCity.toLowerCase()),
    );

    return stateEntry?.[0] || "";
  }, [resolvedCity]);

  const urlFilters = useMemo(
    () => ({
      category: resolvedCategory || searchParams.get("category") || "",

      keyword: searchParams.get("search") || "",

      state: resolvedState || searchParams.get("state") || "",

      city: resolvedCity || searchParams.get("city") || "",

      area: searchParams.get("area") || "",

      profileType: searchParams.get("profileType") || "",

      nationality: searchParams.get("nationality") || "",

      appearance: searchParams.get("appearance") || "",

      hair: searchParams.get("hair") || "",

      services: searchParams.get("services") || "",

      attentionTo: searchParams.get("attentionTo") || "",

      placeOfService: searchParams.get("placeOfService") || "",
    }),
    [resolvedCategory, resolvedState, resolvedCity, searchParams],
  );

  const states = useMemo(() => Object.keys(indianLocations), []);

  const availableCities = useMemo(() => {
    if (!filters.state) {
      return allCities;
    }

    return indianLocations[filters.state] || [];
  }, [filters.state, allCities]);

  const page = Math.max(Number(searchParams.get("page")) || 1, 1);

  const sort = searchParams.get("sort") || "newest";

  const buildApiParams = useMemo(() => {
    const params = {
      page,
      limit: PAGE_SIZE,
      sort,
    };

    const addParam = (key, value) => {
      if (typeof value === "string" && value.trim()) {
        params[key] = value.trim();
      }
    };

    addParam("search", urlFilters.keyword);
    addParam("category", urlFilters.category);
    addParam("state", urlFilters.state);
    addParam("city", urlFilters.city);
    addParam("area", urlFilters.area);
    addParam("profileType", urlFilters.profileType);
    addParam("nationality", urlFilters.nationality);
    addParam("appearance", urlFilters.appearance);
    addParam("hair", urlFilters.hair);
    addParam("services", urlFilters.services);
    addParam("attentionTo", urlFilters.attentionTo);
    addParam("placeOfService", urlFilters.placeOfService);

    return params;
  }, [urlFilters, page, sort]);

  useEffect(() => {
    let cancelled = false;

    const loadAds = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAds(buildApiParams);

        if (cancelled) {
          return;
        }

        setAds(Array.isArray(response.data?.data) ? response.data.data : []);

        setPagination(response.data?.pagination || DEFAULT_PAGINATION);
      } catch (error) {
        if (cancelled) {
          return;
        }

        console.error("Failed to fetch ads:", error);

        setAds([]);
        setPagination(DEFAULT_PAGINATION);

        setError(
          error.response?.data?.message ||
            "Unable to load listings. Please try again.",
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadAds();

    return () => {
      cancelled = true;
    };
  }, [buildApiParams, reloadKey]);

  const updateFilter = (key, value) => {
    setFilters((previous) => ({
      ...previous,
      [key]: value,

      ...(key === "state"
        ? {
            city: "",
          }
        : {}),
    }));
  };

    const openSearchModal = () => {
      setFilters(urlFilters);
      setSearchModalOpen(true);
    };

  const handleModalSearch = (event) => {
    event.preventDefault();

    const nextFilters = Object.fromEntries(
      Object.entries(filters).map(([key, value]) => [
        key,
        typeof value === "string" ? value.trim() : "",
      ]),
    );

    const selectedCategory = nextFilters.category;

    const selectedCity = nextFilters.city;

    const currentCategory = resolvedCategory;

    const currentCity = resolvedCity;

    const categoryChanged = selectedCategory !== currentCategory;

    const cityChanged = selectedCity !== currentCity;

    let targetPath = "/ads";

    /*
     * Build clean category/city routes whenever
     * category or city is selected.
     */
    if (selectedCategory) {
      const categoryPath = `/category/${slugify(selectedCategory)}`;

      if (selectedCity) {
        targetPath = `${categoryPath}/${slugify(selectedCity)}`;
      } else {
        targetPath = categoryPath;
      }
    }

    const isUsingCategoryRoute =
      Boolean(selectedCategory) && (categoryChanged || Boolean(categorySlug));

    const isUsingCityRoute =
      Boolean(selectedCity) && (cityChanged || Boolean(citySlug));

    const params = new URLSearchParams();

    /*
     * If category is not represented by the route,
     * keep it as a query parameter.
     */
    if (!isUsingCategoryRoute && selectedCategory) {
      params.set("category", selectedCategory);
    }

    /*
     * If city is not represented by the route,
     * keep state/city as query parameters.
     */
    if (!isUsingCityRoute) {
      if (nextFilters.state) {
        params.set("state", nextFilters.state);
      }

      if (selectedCity) {
        params.set("city", selectedCity);
      }
    }

    const filterKeys = [
      "keyword",
      "area",
      "profileType",
      "nationality",
      "appearance",
      "hair",
      "services",
      "attentionTo",
      "placeOfService",
    ];

    filterKeys.forEach((key) => {
      const value = nextFilters[key];

      if (!value) {
        return;
      }

      const urlKey = key === "keyword" ? "search" : key;

      params.set(urlKey, value);
    });

    if (sort !== "newest") {
      params.set("sort", sort);
    }

    params.set("page", "1");

    const queryString = params.toString();

    navigate(queryString ? `${targetPath}?${queryString}` : targetPath);

    setSearchModalOpen(false);
    setCategoryMenuOpen(false);
  };

  const handleClearFilters = () => {
    setFilters(emptyFilters);

    /*
     * Query filters are cleared.
     *
     * If currently on:
     * /category/vehicles
     *
     * it stays there.
     *
     * If currently on:
     * /category/vehicles/delhi
     *
     * it stays there.
     */
    setSearchParams({});

    setSearchModalOpen(false);
    setCategoryMenuOpen(false);
  };

  const handleSortChange = (value) => {
    const params = new URLSearchParams(searchParams);

    if (value === "newest") {
      params.delete("sort");
    } else {
      params.set("sort", value);
    }

    params.delete("page");

    setSearchParams(params);
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > pagination.totalPages) {
      return;
    }

    const params = new URLSearchParams(searchParams);

    if (newPage === 1) {
      params.delete("page");
    } else {
      params.set("page", String(newPage));
    }

    setSearchParams(params);

    requestAnimationFrame(() => {
      document.getElementById("listings-section")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  const isPromotionActive = (expiresAt) => {
    return Boolean(expiresAt && new Date(expiresAt).getTime() > currentTime);
  };

  const getPromotion = (ad) => {
    const promotion = ad?.promotion;

    if (!promotion) {
      return null;
    }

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
          : urlFilters.keyword
            ? `Search results for "${urlFilters.keyword}"`
            : "Call girls India and Escort services - Adora";

  const seoDescription =
    resolvedCategory && resolvedCity
      ? `Browse ${resolvedCategory} ads, call girls and escort listings in ${resolvedCity}, India on Adora India. Discover local listings and explore available options.`
      : resolvedCategory
        ? `Browse ${resolvedCategory} ads, call girls and escort listings across India on Adora India. Discover local listings by category and location.`
        : resolvedCity
          ? `Browse local ads, call girls and escort listings in ${resolvedCity}, India on Adora India. Search listings by category and location.`
          : urlFilters.keyword
            ? `Browse search results for ${urlFilters.keyword} on Adora India. Explore classified ads across India.`
            : "Discover classified ads, call girls and escort listings across India on Adora India. Search by category, city and location.";

  const shouldNoIndex = Boolean(
    urlFilters.keyword ||
    urlFilters.area ||
    urlFilters.profileType ||
    urlFilters.nationality ||
    urlFilters.appearance ||
    urlFilters.hair ||
    urlFilters.services ||
    urlFilters.attentionTo ||
    urlFilters.placeOfService ||
    page > 1,
  );

  const canonicalPath =
    resolvedCategory && resolvedCity
      ? `/category/${slugify(resolvedCategory)}/${slugify(resolvedCity)}`
      : resolvedCategory
        ? `/category/${slugify(resolvedCategory)}`
        : "/ads";

  const siteUrl = (
    import.meta.env.VITE_SITE_URL || window.location.origin
  ).replace(/\/$/, "");

  const canonicalUrl = `${siteUrl}${canonicalPath}`;

  const breadcrumbCategory =
    resolvedCategory || urlFilters.category || "All Listings";

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#09090b] text-white">
      <SEO
        title={pageTitle}
        description={seoDescription}
        canonical={canonicalUrl}
        noIndex={shouldNoIndex}
      />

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
                : "text-zinc-300 hover:bg-white/4 hover:text-white"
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
            <div className="absolute left-0 top-[calc(100%+8px)] z-40 w-full max-w-107.5 overflow-hidden rounded-2xl border border-white/10 bg-[#111116]/98 p-2 shadow-2xl shadow-black/50 backdrop-blur-2xl">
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
                className="flex items-center justify-between rounded-xl px-3 py-3 text-sm text-zinc-400 transition hover:bg-white/5 hover:text-white"
              >
                <span>All Listings</span>

                <ChevronRight size={14} className="text-zinc-700" />
              </Link>

              <div className="max-h-80 overflow-y-auto">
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
                          : "text-zinc-400 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          isActive
                            ? "bg-violet-500/15 text-violet-300"
                            : "bg-white/4 text-zinc-500 group-hover:text-violet-300"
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

        <button
          type="button"
          onClick={openSearchModal}
          className="group flex w-full items-center rounded-2xl border border-white/10 bg-[#111115] px-3 py-2.5 text-left shadow-lg shadow-black/10 transition hover:border-violet-500/30 hover:bg-[#141419] sm:px-4"
        >
          <Search
            size={19}
            className="ml-1 shrink-0 text-zinc-500 transition group-hover:text-violet-400 sm:ml-2"
          />

          <span className="min-w-0 flex-1 truncate px-3 py-2 text-xs text-zinc-500 sm:px-4 sm:text-sm">
            {urlFilters.keyword || "Search by city, category or keyword..."}
          </span>

          <span className="hidden shrink-0 rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-black transition hover:bg-zinc-200 sm:block">
            Search
          </span>

          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300 sm:hidden">
            <Search size={17} />
          </span>
        </button>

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

        <div className="mt-6">
          <AdsToolbar
            totalAds={pagination.totalAds}
            loading={loading}
            sort={sort}
            setSort={handleSortChange}
            onOpenFilters={openSearchModal}
          />
        </div>

        <ActiveFilters
          search={urlFilters.keyword}
          category={urlFilters.category}
          state={urlFilters.state}
          city={urlFilters.city}
          area={urlFilters.area}
          profileType={urlFilters.profileType}
          nationality={urlFilters.nationality}
          appearance={urlFilters.appearance}
          hair={urlFilters.hair}
          services={urlFilters.services}
          attentionTo={urlFilters.attentionTo}
          placeOfService={urlFilters.placeOfService}
          onClear={handleClearFilters}
        />

        {error && !loading && (
          <div className="mt-6 rounded-2xl border border-red-500/10 bg-red-500/4 px-5 py-5 text-center">
            <p className="text-sm text-red-300">{error}</p>

            <button
              type="button"
              onClick={() => setReloadKey((previous) => previous + 1)}
              className="mt-3 text-xs font-bold text-white underline underline-offset-4 transition hover:text-violet-300"
            >
              Try Again
            </button>
          </div>
        )}

        {loading ? (
          <div className="mt-6">
            <AdsSkeleton count={PAGE_SIZE} />
          </div>
        ) : ads.length === 0 ? (
          <div className="mt-6 rounded-3xl border border-white/[0.07] bg-white/2 px-6 py-20 text-center">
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
          <div
            id="listings-section"
            className="mt-6 space-y-4 sm:mt-7 sm:space-y-5"
          >
            {ads.map((ad) => (
              <AdListItem key={ad._id} ad={ad} promotion={getPromotion(ad)} />
            ))}
          </div>
        )}

        {!loading && pagination.totalPages > 1 && (
          <Pagination pagination={pagination} onPageChange={handlePageChange} />
        )}

        <AdsBottomSections category={resolvedCategory} city={resolvedCity} />
      </main>

      <Footer />
    </div>
  );
};

export default Ads;
