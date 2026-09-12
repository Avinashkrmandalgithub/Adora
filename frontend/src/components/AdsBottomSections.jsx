import { ChevronRight, MapPin, ShieldCheck } from "lucide-react";

import { Link } from "react-router-dom";

import {
  mainCategories,
  secondaryCategories,
  indianLocations,
} from "../data/categoriesData.js";

import { slugify } from "../utils/slugify";

const allCategories = [...mainCategories, ...secondaryCategories];

const AdsBottomSections = ({ category = "", city = "" }) => {
  const states = Object.keys(indianLocations);

  const popularCities = [
    ...new Set(Object.values(indianLocations).flat()),
  ].slice(0, 30);

  const categoryLinks = allCategories.slice(0, 18);

  const getCityUrl = (cityName) => {
    if (category) {
      return `/category/${slugify(category)}/${slugify(cityName)}`;
    }

    return `/ads?city=${encodeURIComponent(cityName)}`;
  };

  const getStateUrl = (stateName) => {
    if (category) {
      return `/ads?category=${encodeURIComponent(
        category,
      )}&state=${encodeURIComponent(stateName)}`;
    }

    return `/ads?state=${encodeURIComponent(stateName)}`;
  };

  return (
    <section aria-label="Explore Adora listings" className="mt-16 space-y-6">
      {/* Categories */}
      <section className="rounded-3xl border border-white/10 bg-[#111116] p-6 sm:p-8">
        <div className="mb-7">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-violet-400">
            Explore Adora
          </p>

          <h2 className="mt-2 text-2xl font-black tracking-tight text-white">
            Browse Categories
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-500">
            Explore classified listings by category and discover listings
            available across different cities and states in India.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categoryLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                to={`/category/${slugify(item.name)}`}
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/2.5 px-4 py-4 transition hover:border-violet-500/30 hover:bg-violet-500/5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-zinc-400 transition group-hover:bg-violet-500/10 group-hover:text-violet-300">
                  <Icon size={18} />
                </span>

                <span className="min-w-0 flex-1 truncate text-sm font-semibold text-zinc-300 transition group-hover:text-white">
                  {item.name}
                </span>

                <ChevronRight
                  size={15}
                  className="shrink-0 text-zinc-700 transition group-hover:text-violet-400"
                />
              </Link>
            );
          })}
        </div>

        {allCategories.length > categoryLinks.length && (
          <div className="mt-6 text-center">
            <Link
              to="/ads"
              className="inline-flex items-center gap-1 text-xs font-bold text-violet-400 transition hover:text-white"
            >
              View All Categories
              <ChevronRight size={14} />
            </Link>
          </div>
        )}
      </section>

      {/* States */}
      <section className="rounded-3xl border border-white/10 bg-[#111116] p-6 sm:p-8">
        <div className="mb-7">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-violet-400">
            Browse by Location
          </p>

          <h2 className="mt-2 text-2xl font-black tracking-tight text-white">
            Popular States in India
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-500">
            Find local listings by state and explore available categories and
            cities across India.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {states.map((stateName) => (
            <Link
              key={stateName}
              to={getStateUrl(stateName)}
              className="rounded-xl border border-white/10 bg-white/2.5 px-4 py-2.5 text-xs font-semibold text-zinc-400 transition hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-violet-300"
            >
              {stateName}
            </Link>
          ))}
        </div>
      </section>

      {/* Cities */}
      <section className="rounded-3xl border border-white/10 bg-[#111116] p-6 sm:p-8">
        <div className="mb-7">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-violet-400">
            Find Listings Near You
          </p>

          <h2 className="mt-2 text-2xl font-black tracking-tight text-white">
            Popular Cities
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-500">
            Explore local listings in popular Indian cities.
            {category
              ? ` Browse ${category.toLowerCase()} listings by city.`
              : ""}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {popularCities.map((cityName) => (
            <Link
              key={cityName}
              to={getCityUrl(cityName)}
              className="group flex items-center gap-2 rounded-xl border border-white/10 bg-white/2.5 px-3 py-3 text-xs font-medium text-zinc-400 transition hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-white"
            >
              <MapPin size={13} className="shrink-0 text-violet-400" />

              <span className="truncate">{cityName}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Category + City SEO links */}
      {category && (
        <section className="rounded-3xl border border-white/10 bg-[#111116] p-6 sm:p-8">
          <div className="mb-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-violet-400">
              Local Listings
            </p>

            <h2 className="mt-2 text-2xl font-black tracking-tight text-white">
              {category} Listings by City
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-500">
              Browse {category.toLowerCase()} listings in cities across India.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {popularCities.slice(0, 20).map((cityName) => (
              <Link
                key={cityName}
                to={`/category/${slugify(category)}/${slugify(cityName)}`}
                className="rounded-xl border border-white/10 bg-white/2.5 px-3 py-3 text-xs font-medium text-zinc-400 transition hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-white"
              >
                {category} in {cityName}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* About */}
      <section className="rounded-3xl border border-white/10 bg-[#111116] px-6 py-8 sm:px-10">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center gap-2">
            <ShieldCheck size={20} className="text-violet-400" />

            <h2 className="text-xl font-black text-white">About Adora India</h2>
          </div>

          <div className="mt-6 space-y-5 text-sm leading-7 text-zinc-500">
            <p>
              Adora is a classified listings platform that helps users discover
              local listings across India. Listings can be explored by category,
              city, state and other available filters.
            </p>

            <p>
              Use search and location filters to find relevant listings.
              Individual listings may contain contact information supplied by
              the advertiser.
            </p>

            <p>
              Information published by advertisers should be independently
              verified. Adora does not guarantee the accuracy, authenticity or
              legality of information supplied by users.
            </p>
          </div>
        </div>
      </section>

      {/* Safety */}
      <section className="rounded-3xl border border-violet-500/10 bg-violet-500/3 px-6 py-7 sm:px-10">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-sm font-bold text-white">
            Stay Safe While Using Adora
          </h2>

          <p className="mt-2 text-xs leading-6 text-zinc-500">
            Never share passwords, OTPs or sensitive financial information with
            another user. Verify listing information independently and report
            suspicious, fraudulent or prohibited listings through the
            appropriate support channels.
          </p>

          <Link
            to="/security"
            className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-violet-400 transition hover:text-white"
          >
            Security Guidelines
            <ChevronRight size={14} />
          </Link>
        </div>
      </section>
    </section>
  );
};

export default AdsBottomSections;
