import { useEffect, useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  MapPin,
  Search,
} from "lucide-react";
import {
  Link,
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

const allCategories = [
  ...mainCategories,
  ...secondaryCategories,
];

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

const Ads = () => {
  const {
    category: categorySlug,
    city: citySlug,
  } = useParams();

  const [searchParams, setSearchParams] =
    useSearchParams();

  const [categoryMenuOpen, setCategoryMenuOpen] =
    useState(false);

  const [searchModalOpen, setSearchModalOpen] =
    useState(false);

  const [ads, setAds] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [filters, setFilters] =
    useState(emptyFilters);

  const [pagination, setPagination] =
    useState({
      currentPage: 1,
      perPage: 8,
      totalAds: 0,
      totalPages: 1,
      hasNextPage: false,
      hasPreviousPage: false,
    });

  const allCities = useMemo(
    () =>
      [
        ...new Set(
          Object.values(indianLocations).flat(),
        ),
      ].sort(),
    [],
  );

  const resolvedCategory = useMemo(() => {
    if (!categorySlug) {
      return "";
    }

    const category = allCategories.find(
      (item) =>
        slugify(item.name) ===
        categorySlug.toLowerCase(),
    );

    return category?.name || "";
  }, [categorySlug]);

  const resolvedCity = useMemo(() => {
    if (!citySlug) {
      return "";
    }

    return (
      allCities.find(
        (city) =>
          slugify(city) ===
          citySlug.toLowerCase(),
      ) || ""
    );
  }, [citySlug, allCities]);

  const resolvedState = useMemo(() => {
    if (!resolvedCity) {
      return "";
    }

    const stateEntry = Object.entries(
      indianLocations,
    ).find(([, cities]) =>
      cities.some(
        (city) =>
          city.toLowerCase() ===
          resolvedCity.toLowerCase(),
      ),
    );

    return stateEntry?.[0] || "";
  }, [resolvedCity]);

  const urlFilters = useMemo(
    () => ({
      category:
        resolvedCategory ||
        searchParams.get("category") ||
        "",

      keyword:
        searchParams.get("search") || "",

      state:
        resolvedState ||
        searchParams.get("state") ||
        "",

      city:
        resolvedCity ||
        searchParams.get("city") ||
        "",

      area:
        searchParams.get("area") || "",

      profileType:
        searchParams.get("profileType") || "",

      nationality:
        searchParams.get("nationality") || "",

      appearance:
        searchParams.get("appearance") || "",

      hair:
        searchParams.get("hair") || "",

      services:
        searchParams.get("services") || "",

      attentionTo:
        searchParams.get("attentionTo") || "",

      placeOfService:
        searchParams.get("placeOfService") || "",
    }),
    [
      resolvedCategory,
      resolvedState,
      resolvedCity,
      searchParams,
    ],
  );

  useEffect(() => {
    setFilters(urlFilters);
  }, [urlFilters]);

  const states = useMemo(
    () => Object.keys(indianLocations),
    [],
  );

  const availableCities = useMemo(() => {
    if (!filters.state) {
      return allCities;
    }

    return indianLocations[filters.state] || [];
  }, [filters.state, allCities]);

  const page =
    Number(searchParams.get("page")) || 1;

  const sort =
    searchParams.get("sort") || "newest";

  const buildApiParams = useMemo(() => {
    const params = {
      page,
      limit: 8,
      sort,
    };

    const addParam = (key, value) => {
      if (
        typeof value === "string" &&
        value.trim()
      ) {
        params[key] = value.trim();
      }
    };

    addParam(
      "search",
      urlFilters.keyword,
    );

    addParam(
      "category",
      urlFilters.category,
    );

    addParam(
      "state",
      urlFilters.state,
    );

    addParam(
      "city",
      urlFilters.city,
    );

    addParam(
      "area",
      urlFilters.area,
    );

    addParam(
      "profileType",
      urlFilters.profileType,
    );

    addParam(
      "nationality",
      urlFilters.nationality,
    );

    addParam(
      "appearance",
      urlFilters.appearance,
    );

    addParam(
      "hair",
      urlFilters.hair,
    );

    addParam(
      "services",
      urlFilters.services,
    );

    addParam(
      "attentionTo",
      urlFilters.attentionTo,
    );

    addParam(
      "placeOfService",
      urlFilters.placeOfService,
    );

    return params;
  }, [urlFilters, page, sort]);

  const fetchAds = async () => {
    try {
      setLoading(true);
      setError("");

      const response =
        await getAds(buildApiParams);

      setAds(
        Array.isArray(response.data?.data)
          ? response.data.data
          : [],
      );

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
      console.error(
        "Failed to fetch ads:",
        error,
      );

      setAds([]);

      setError(
        error.response?.data?.message ||
          "Unable to load listings. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await getAds(buildApiParams);

        if (cancelled) {
          return;
        }

        setAds(
          Array.isArray(
            response.data?.data,
          )
            ? response.data.data
            : [],
        );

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
        if (cancelled) {
          return;
        }

        console.error(
          "Failed to fetch ads:",
          error,
        );

        setAds([]);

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

    load();

    return () => {
      cancelled = true;
    };
  }, [buildApiParams]);

  const updateFilter = (
    key,
    value,
  ) => {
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

  const handleModalSearch = (
    event,
  ) => {
    event.preventDefault();

    const nextFilters = {
      ...filters,

      keyword:
        typeof filters.keyword ===
        "string"
          ? filters.keyword.trim()
          : "",

      category:
        typeof filters.category ===
        "string"
          ? filters.category.trim()
          : "",

      state:
        typeof filters.state ===
        "string"
          ? filters.state.trim()
          : "",

      city:
        typeof filters.city ===
        "string"
          ? filters.city.trim()
          : "",

      area:
        typeof filters.area ===
        "string"
          ? filters.area.trim()
          : "",

      profileType:
        typeof filters.profileType ===
        "string"
          ? filters.profileType.trim()
          : "",

      nationality:
        typeof filters.nationality ===
        "string"
          ? filters.nationality.trim()
          : "",

      appearance:
        typeof filters.appearance ===
        "string"
          ? filters.appearance.trim()
          : "",

      hair:
        typeof filters.hair ===
        "string"
          ? filters.hair.trim()
          : "",

      services:
        typeof filters.services ===
        "string"
          ? filters.services.trim()
          : "",

      attentionTo:
        typeof filters.attentionTo ===
        "string"
          ? filters.attentionTo.trim()
          : "",

      placeOfService:
        typeof filters.placeOfService ===
        "string"
          ? filters.placeOfService.trim()
          : "",
    };

    const params =
      new URLSearchParams();

    const addUrlParam = (
      key,
      value,
    ) => {
      if (
        typeof value === "string" &&
        value.trim()
      ) {
        params.set(
          key,
          value.trim(),
        );
      }
    };

    if (!categorySlug) {
      addUrlParam(
        "category",
        nextFilters.category,
      );
    }

    if (!citySlug) {
      addUrlParam(
        "state",
        nextFilters.state,
      );

      addUrlParam(
        "city",
        nextFilters.city,
      );
    }

    addUrlParam(
      "search",
      nextFilters.keyword,
    );

    addUrlParam(
      "area",
      nextFilters.area,
    );

    addUrlParam(
      "profileType",
      nextFilters.profileType,
    );

    addUrlParam(
      "nationality",
      nextFilters.nationality,
    );

    addUrlParam(
      "appearance",
      nextFilters.appearance,
    );

    addUrlParam(
      "hair",
      nextFilters.hair,
    );

    addUrlParam(
      "services",
      nextFilters.services,
    );

    addUrlParam(
      "attentionTo",
      nextFilters.attentionTo,
    );

    addUrlParam(
      "placeOfService",
      nextFilters.placeOfService,
    );

    if (sort !== "newest") {
      params.set(
        "sort",
        sort,
      );
    }

    params.set(
      "page",
      "1",
    );

    setSearchParams(params);

    setSearchModalOpen(false);
    setCategoryMenuOpen(false);
  };

  const handleClearFilters = () => {
    setFilters(emptyFilters);

    const params =
      new URLSearchParams();

    if (categorySlug) {
      setSearchParams(params);
      setSearchModalOpen(false);
      setCategoryMenuOpen(false);
      return;
    }

    if (citySlug) {
      setSearchParams(params);
      setSearchModalOpen(false);
      setCategoryMenuOpen(false);
      return;
    }

    setSearchParams({});
    setSearchModalOpen(false);
    setCategoryMenuOpen(false);
  };

  const handleSortChange = (
    value,
  ) => {
    const params =
      new URLSearchParams(
        searchParams,
      );

    params.set(
      "sort",
      value,
    );

    params.set(
      "page",
      "1",
    );

    setSearchParams(params);
  };

  const handlePageChange = (
    newPage,
  ) => {
    if (
      newPage < 1 ||
      newPage >
        pagination.totalPages
    ) {
      return;
    }

    const params =
      new URLSearchParams(
        searchParams,
      );

    if (newPage === 1) {
      params.delete("page");
    } else {
      params.set(
        "page",
        String(newPage),
      );
    }

    setSearchParams(params);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const isPromotionActive = (
    expiresAt,
  ) => {
    return Boolean(
      expiresAt &&
        new Date(
          expiresAt,
        ).getTime() >
          Date.now(),
    );
  };

  const getPromotion = (
    ad,
  ) => {
    const promotion =
      ad?.promotion;

    if (!promotion) {
      return null;
    }

    if (
      promotion.isSuperTop &&
      isPromotionActive(
        promotion.superTopExpiresAt,
      )
    ) {
      return "SUPER TOP";
    }

    if (
      promotion.isTop &&
      isPromotionActive(
        promotion.topExpiresAt,
      )
    ) {
      return "TOP";
    }

    if (
      promotion.isBoosted &&
      isPromotionActive(
        promotion.boostExpiresAt,
      )
    ) {
      return "BOOST";
    }

    return null;
  };

  const pageTitle =
    resolvedCategory &&
    resolvedCity
      ? `${resolvedCategory} in ${resolvedCity}`
      : resolvedCategory
        ? `${resolvedCategory} Listings`
        : resolvedCity
          ? `Listings in ${resolvedCity}`
          : urlFilters.keyword
            ? `Search results for "${urlFilters.keyword}"`
            : "Discover Listings";

  const seoDescription =
    resolvedCategory &&
    resolvedCity
      ? `Browse ${resolvedCategory} listings in ${resolvedCity}, India on Adora India. Discover local listings and explore available options.`
      : resolvedCategory
        ? `Browse ${resolvedCategory} listings across India on Adora India. Discover local listings by category and location.`
        : resolvedCity
          ? `Browse local classified listings in ${resolvedCity}, India on Adora India. Search listings by category and location.`
          : urlFilters.keyword
            ? `Browse search results for ${urlFilters.keyword} on Adora India. Explore classified listings across India.`
            : "Discover classified listings across India on Adora India. Search by category, city and location.";

  const shouldNoIndex =
    Boolean(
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
    resolvedCategory &&
    resolvedCity
      ? `/category/${slugify(
          resolvedCategory,
        )}/${slugify(
          resolvedCity,
        )}`
      : resolvedCategory
        ? `/category/${slugify(
            resolvedCategory,
          )}`
        : "/ads";

  const siteUrl =
    (
      import.meta.env
        .VITE_SITE_URL ||
      window.location.origin
    ).replace(/\/$/, "");

  const canonicalUrl =
    `${siteUrl}${canonicalPath}`;

  const breadcrumbCategory =
    resolvedCategory ||
    urlFilters.category ||
    "All Listings";

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#09090b] text-white">
      <SEO
        title={pageTitle}
        description={
          seoDescription
        }
        canonical={
          canonicalUrl
        }
        noIndex={
          shouldNoIndex
        }
      />

      <SearchModal
        open={searchModalOpen}
        onClose={() =>
          setSearchModalOpen(
            false,
          )
        }
        filters={filters}
        updateFilter={
          updateFilter
        }
        availableCities={
          availableCities
        }
        states={states}
        categories={
          allCategories
        }
        onSearch={
          handleModalSearch
        }
        onClear={
          handleClearFilters
        }
      />

      <main className="mx-auto w-full max-w-6xl px-4 pb-12 pt-5 sm:px-6 sm:pt-7 lg:px-8">
        <div className="relative mb-4 flex items-center gap-1.5 text-xs sm:text-sm">
          <Link
            to="/"
            className="font-medium text-zinc-500 transition hover:text-violet-300"
          >
            Adora India
          </Link>

          <ChevronRight
            size={14}
            className="shrink-0 text-zinc-700"
          />

          <button
            type="button"
            onClick={() =>
              setCategoryMenuOpen(
                (previous) =>
                  !previous,
              )
            }
            className={`group flex max-w-[70vw] items-center gap-1 rounded-lg px-1.5 py-1 font-semibold transition ${
              categoryMenuOpen
                ? "bg-violet-500/10 text-violet-300"
                : "text-zinc-300 hover:bg-white/[0.04] hover:text-white"
            }`}
          >
            <span className="truncate">
              {breadcrumbCategory}
            </span>

            <ChevronDown
              size={13}
              className={`shrink-0 transition-transform ${
                categoryMenuOpen
                  ? "rotate-180"
                  : ""
              }`}
            />
          </button>

          {resolvedCity && (
            <>
              <ChevronRight
                size={14}
                className="shrink-0 text-zinc-700"
              />

              <span className="flex min-w-0 items-center gap-1 text-zinc-500">
                <MapPin
                  size={12}
                  className="shrink-0 text-violet-400"
                />

                <span className="truncate">
                  {resolvedCity}
                </span>
              </span>
            </>
          )}

          {categoryMenuOpen && (
            <div className="absolute left-0 top-[calc(100%+8px)] z-40 w-full max-w-[430px] overflow-hidden rounded-2xl border border-white/10 bg-[#111116]/98 p-2 shadow-2xl shadow-black/50 backdrop-blur-2xl">
              <div className="px-3 pb-2 pt-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-violet-400">
                  Categories
                </p>

                <p className="mt-1 text-xs text-zinc-600">
                  Browse listings by
                  category
                </p>
              </div>

              <Link
                to="/ads"
                onClick={() =>
                  setCategoryMenuOpen(
                    false,
                  )
                }
                className="flex items-center justify-between rounded-xl px-3 py-3 text-sm text-zinc-400 transition hover:bg-white/5 hover:text-white"
              >
                <span>
                  All Listings
                </span>

                <ChevronRight
                  size={14}
                  className="text-zinc-700"
                />
              </Link>

              <div className="max-h-80 overflow-y-auto">
                {allCategories.map(
                  (item) => {
                    const Icon =
                      item.icon;

                    const isActive =
                      item.name ===
                      resolvedCategory;

                    return (
                      <Link
                        key={
                          item.name
                        }
                        to={`/category/${slugify(
                          item.name,
                        )}`}
                        onClick={() =>
                          setCategoryMenuOpen(
                            false,
                          )
                        }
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
                              : "bg-white/[0.04] text-zinc-500 group-hover:text-violet-300"
                          }`}
                        >
                          <Icon
                            size={16}
                          />
                        </span>

                        <span className="flex-1 truncate text-sm font-medium">
                          {
                            item.name
                          }
                        </span>

                        <ChevronRight
                          size={14}
                          className="text-zinc-700 transition group-hover:text-violet-400"
                        />
                      </Link>
                    );
                  },
                )}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() =>
            setSearchModalOpen(
              true,
            )
          }
          className="group flex w-full items-center rounded-2xl border border-white/10 bg-[#111115] px-3 py-2.5 text-left shadow-lg shadow-black/10 transition hover:border-violet-500/30 hover:bg-[#141419] sm:px-4"
        >
          <Search
            size={19}
            className="ml-1 shrink-0 text-zinc-500 transition group-hover:text-violet-400 sm:ml-2"
          />

          <span className="min-w-0 flex-1 truncate px-3 py-2 text-xs text-zinc-500 sm:px-4 sm:text-sm">
            {urlFilters.keyword ||
              "Search by city, category or keyword..."}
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
              <MapPin
                size={14}
                className="text-violet-400"
              />

              {resolvedCity}
            </div>
          )}
        </div>

        <div className="mt-6">
          <AdsToolbar
            totalAds={
              pagination.totalAds
            }
            loading={loading}
            sort={sort}
            setSort={
              handleSortChange
            }
            onOpenFilters={() =>
              setSearchModalOpen(
                true,
              )
            }
          />
        </div>

        <ActiveFilters
          search={
            urlFilters.keyword
          }
          category={
            urlFilters.category
          }
          state={
            urlFilters.state
          }
          city={
            urlFilters.city
          }
          onClear={
            handleClearFilters
          }
        />

        {error && !loading && (
          <div className="mt-6 rounded-2xl border border-red-500/10 bg-red-500/[0.04] px-5 py-5 text-center">
            <p className="text-sm text-red-300">
              {error}
            </p>

            <button
              type="button"
              onClick={fetchAds}
              className="mt-3 text-xs font-bold text-white underline underline-offset-4 transition hover:text-violet-300"
            >
              Try Again
            </button>
          </div>
        )}

        {loading ? (
          <div className="mt-6">
            <AdsSkeleton count={6} />
          </div>
        ) : ads.length === 0 ? (
          <div className="mt-6 rounded-3xl border border-white/[0.07] bg-white/[0.02] px-6 py-20 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10">
              <Search
                size={24}
                className="text-violet-400"
              />
            </div>

            <h2 className="mt-5 text-lg font-bold">
              No listings found
            </h2>

            <p className="mt-2 text-sm text-zinc-600">
              Try another search or
              change your filters.
            </p>

            <button
              type="button"
              onClick={
                handleClearFilters
              }
              className="mt-6 rounded-xl bg-white px-5 py-3 text-sm font-bold text-black transition hover:bg-zinc-200"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-4 sm:mt-7 sm:space-y-5">
            {ads.map((ad) => (
              <AdListItem
                key={ad._id}
                ad={ad}
                promotion={getPromotion(
                  ad,
                )}
              />
            ))}
          </div>
        )}

        <Pagination
          pagination={pagination}
          onPageChange={
            handlePageChange
          }
        />

        <AdsBottomSections
          category={
            resolvedCategory
          }
          city={resolvedCity}
        />
      </main>

      <Footer />
    </div>
  );
};

export default Ads;