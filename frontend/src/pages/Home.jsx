import { useState } from "react";
import { Search, ChevronRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import {
  mainCategories,
  secondaryCategories,
  indianLocations,
} from "../data/categoriesData.js";

import SEO from "../components/SEO";
import { slugify } from "../utils/slugify";
import SearchModal from "../components/SearchModal";
import Footer from "../components/Footer";

const Home = () => {
  const navigate = useNavigate();

  const allCategories = [...mainCategories, ...secondaryCategories];

  const [searchModalOpen, setSearchModalOpen] = useState(false);

  const [searchFilters, setSearchFilters] = useState({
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
  });

  const updateSearchFilter = (field, value) => {
    setSearchFilters((prev) => ({
      ...prev,
      [field]: value,

      ...(field === "state"
        ? {
            city: "",
            area: "",
          }
        : {}),

      ...(field === "city"
        ? {
            area: "",
          }
        : {}),
    }));
  };

  const states = Object.keys(indianLocations);

  const availableCities = searchFilters.state
    ? indianLocations[searchFilters.state] || []
    : [...new Set(Object.values(indianLocations).flat())];

  const handleModalSearch = (e) => {
    e.preventDefault();

    const { category, keyword, state, city } = searchFilters;

    const params = new URLSearchParams();

    if (keyword.trim()) {
      params.set("search", keyword.trim());
    }

    /*
     * Category and city use SEO-friendly routes.
     * Other filters remain query parameters.
     */

    if (category && city) {
      const query = params.toString();

      setSearchModalOpen(false);

      navigate(
        `/category/${slugify(category)}/${slugify(city)}${
          query ? `?${query}` : ""
        }`,
      );

      return;
    }

    if (category) {
      const query = params.toString();

      setSearchModalOpen(false);

      navigate(`/category/${slugify(category)}${query ? `?${query}` : ""}`);

      return;
    }

    if (city) {
      params.set("city", city);
    }

    if (state) {
      params.set("state", state);
    }

    setSearchModalOpen(false);

    navigate(params.toString() ? `/ads?${params.toString()}` : "/ads");
  };

  const clearSearchFilters = () => {
    setSearchFilters({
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
    });
  };

  const searchByCategory = (category) => {
    navigate(`/category/${slugify(category)}`);
  };

  const searchByCategoryAndCity = (category, city) => {
    navigate(`/category/${slugify(category)}/${slugify(city)}`);
  };

  const searchByCity = (city) => {
    navigate(`/ads?city=${encodeURIComponent(city)}`);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#09090b] text-white">
      <SEO
        title="Escort service and Adult meetings in India - Adora"
        description="Discover local listings and personal escort service, call girls, male escort, transsexual and adult meeting profiles across India on Adora. Browse listings by city and explore detailed profiles, locations and available information."
      />
      {/* =========================================================
          HERO
      ========================================================= */}

      <section className="relative isolate flex min-h-155 items-center overflow-hidden border-b border-white/10 sm:min-h-170 lg:min-h-[72vh]">
        <div
          className="absolute inset-0 -z-30 bg-cover bg-position-[center_right] sm:bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1509854120-eeab44807cd0?q=80&w=2000&auto=format&fit=crop')",
          }}
        />

        <div className="absolute inset-0 -z-20 bg-linear-to-b from-[#09090b]/65 via-[#09090b]/75 to-[#09090b]/95 sm:bg-linear-to-r sm:from-[#09090b]/95 sm:via-[#09090b]/70 sm:to-[#09090b]/20" />

        <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-linear-to-t from-[#09090b] to-transparent sm:h-40" />

        <div className="absolute left-1/2 top-1/2 -z-10 h-75 w-75 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/15 blur-[110px] sm:h-100 sm:w-100 sm:blur-[140px]" />

        <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-20">
          <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-violet-400 sm:text-xs">
              Adora India
            </p>

            <h1 className="mt-4 max-w-3xl text-4xl font-black leading-[1.04] tracking-tight sm:mt-5 sm:text-6xl lg:text-7xl">
              Discover what's
              <span className="block bg-linear-to-r from-violet-400 via-fuchsia-300 to-white bg-clip-text text-transparent">
                around you.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-zinc-300 sm:mt-6 sm:text-base sm:leading-7 lg:mx-0 lg:text-lg">
              Explore local listings and discover what is available around you
              across India.
            </p>

            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              className="group mx-auto mt-8 flex w-full max-w-2xl items-center rounded-full border border-white/20 bg-black/45 p-1.5 text-left shadow-2xl shadow-black/30 backdrop-blur-xl transition duration-300 hover:border-violet-400/50 hover:bg-black/55 sm:mt-9 sm:p-2 lg:mx-0"
            >
              <Search
                size={20}
                className="ml-3 shrink-0 text-zinc-400 transition group-hover:text-violet-300 sm:ml-4"
              />

              <span className="min-w-0 flex-1 px-3 py-3 text-xs text-zinc-300 sm:px-4 sm:text-base">
                <span className="block truncate">
                  Search by city, category or keyword...
                </span>
              </span>

              <span className="hidden shrink-0 rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition group-hover:bg-zinc-200 sm:block sm:px-7">
                Search
              </span>
            </button>

            <div className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
              {["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Pune"].map(
                (city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => searchByCity(city)}
                    className="rounded-full border border-white/15 bg-black/30 px-3.5 py-2 text-[11px] text-zinc-300 backdrop-blur-md transition hover:border-violet-400/40 hover:bg-violet-500/15 hover:text-violet-200 sm:px-4 sm:text-xs"
                  >
                    {city}
                  </button>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CATEGORY CARDS
      ========================================================= */}

      <section className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-12">
        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-400">
            Explore
          </p>

          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            Find what you're looking for
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-zinc-500">
            Browse popular categories and discover listings available across
            India.
          </p>
        </div>


<div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
  {allCategories.map((cat) => {
    const Icon = cat.icon;

    return (
      <article
        key={cat.name}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#111115] shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-950/30"
      >
        {/* ============================================================
            IMAGE + CATEGORY
        ============================================================ */}

        <Link
          to={`/category/${slugify(cat.name)}`}
          className="block"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900">
            {/* IMAGE */}

            <img
              src={cat.image}
              alt={cat.name}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
            />

            {/* DARK GRADIENT */}

            <div className="absolute inset-0 bg-gradient-to-t from-[#111115] via-black/25 to-black/10" />

            {/* EXTRA HOVER OVERLAY */}

            <div className="absolute inset-0 bg-violet-950/0 transition-colors duration-500 group-hover:bg-violet-950/10" />

            {/* CATEGORY BADGE */}

            <div className="absolute left-4 top-4">
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/50 px-3 py-2 backdrop-blur-md">
                <Icon
                  size={17}
                  strokeWidth={2}
                  className="text-violet-300"
                />

                <span className="text-xs font-semibold text-white">
                  {cat.name}
                </span>
              </div>
            </div>

            {/* BOTTOM TITLE */}

            <div className="absolute bottom-0 left-0 right-0 p-5">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {cat.name}
                  </h3>

                  <p className="mt-1 text-xs text-zinc-300">
                    Explore listings in your city
                  </p>
                </div>

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-black/40 backdrop-blur-md transition duration-300 group-hover:border-violet-400/40 group-hover:bg-violet-500/20">
                  <ChevronRight
                    size={17}
                    className="text-zinc-400 transition duration-300 group-hover:translate-x-0.5 group-hover:text-violet-300"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ============================================================
              DESCRIPTION
          ============================================================ */}

          <div className="p-5">
            <p className="line-clamp-3 text-sm leading-6 text-zinc-400">
              {cat.description}
            </p>
          </div>
        </Link>

        {/* ============================================================
            POPULAR LOCATIONS
        ============================================================ */}

        <div className="mt-auto px-5 pb-5">
          <div className="border-t border-white/10 pt-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-600">
                Popular locations
              </p>

              <span className="text-[10px] text-zinc-700">
                {cat.cities.length} cities
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {cat.cities.map((city) => (
                <Link
                  key={city}
                  to={`/category/${slugify(cat.name)}/${slugify(city)}`}
                  className="group/city flex w-full items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-left text-xs text-zinc-400 transition-all duration-200 hover:border-violet-400/30 hover:bg-violet-500/10 hover:text-violet-300"
                >
                  <span>
                    {cat.name}
                    <span className="mx-1 text-zinc-700">
                      in
                    </span>
                    {city}
                  </span>

                  <ChevronRight
                    size={14}
                    className="shrink-0 text-zinc-600 transition-transform duration-200 group-hover/city:translate-x-0.5 group-hover/city:text-violet-400"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    );
  })}
</div>


      </section>

      {/* =========================================================
          INFORMATION
      ========================================================= */}

      <section className="border-y border-white/10 bg-[#0d0d11] py-12 sm:py-14">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-400">
            Welcome to Adora
          </p>

          <h2 className="mt-4 text-2xl font-black sm:text-3xl">
            India's modern classified marketplace
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-zinc-400">
            Discover local listings, products, services and opportunities across
            India. Search by category, city or keyword and explore relevant
            listings.
          </p>
        </div>
      </section>

      {/* =========================================================
          CATEGORY + CITY
      ========================================================= */}

      <section className="bg-[#0d0d11] py-12 sm:py-14">
        <div className="mx-auto w-full max-w-5xl space-y-6 px-5 sm:space-y-8 sm:px-6 lg:px-8">
          {allCategories.map((cat) => {
            const Icon = cat.icon;

            return (
              <div
                key={cat.name}
                className="rounded-3xl border border-white/10 bg-white/2 p-5 backdrop-blur-md sm:p-8"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10">
                      <Icon size={20} className="text-violet-400" />
                    </div>

                    <div>
                      <h3 className="text-xl font-black text-white">
                        {cat.name}
                      </h3>

                      <p className="mt-1 text-xs text-zinc-600">
                        Browse by city
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => searchByCategory(cat.name)}
                    className="w-fit rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs font-semibold text-zinc-400 transition hover:bg-white hover:text-black"
                  >
                    View all
                  </button>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3">
                  {cat.cities.map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => searchByCategoryAndCity(cat.name, city)}
                      className="rounded-full border border-violet-400/20 bg-violet-500/5 px-4 py-2.5 text-xs font-semibold text-violet-300 transition hover:border-violet-400 hover:bg-violet-500 hover:text-white sm:px-5"
                    >
                      {city}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => searchByCategory(cat.name)}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold text-zinc-400 transition hover:bg-white hover:text-black sm:px-5"
                  >
                    All Cities
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================
          CTA
      ========================================================= */}

      <section className="border-t border-white/10 bg-[#09090b] py-14 sm:py-16">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center sm:px-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10">
            <Search size={24} className="text-violet-400" />
          </div>

          <h2 className="mt-6 text-3xl font-black sm:text-4xl">
            Looking for something specific?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-zinc-500">
            Search by category, city or keyword to quickly find relevant
            listings.
          </p>

          <button
            type="button"
            onClick={() => setSearchModalOpen(true)}
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-black transition hover:bg-zinc-200"
          >
            <Search size={17} />
            Start Searching
          </button>
        </div>
      </section>

      <Footer />

      <SearchModal
        open={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        filters={searchFilters}
        updateFilter={updateSearchFilter}
        availableCities={availableCities}
        states={states}
        categories={allCategories}
        onSearch={handleModalSearch}
        onClear={clearSearchFilters}
      />
    </div>
  );
};

export default Home;
