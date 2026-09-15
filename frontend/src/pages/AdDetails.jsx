import { useEffect, useMemo, useState } from "react";

import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  BriefcaseBusiness,
  Check,
  Clock3,
  MapPin,
  Share2,
  ShieldAlert,
  UserRound,
} from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";

import { getAdById } from "../services/ad.service";
import { slugify } from "../utils/slugify";

import SEO from "../components/SEO";
import AdGallery from "../components/AdGallery";
import AdHeader from "../components/AdHeader";
import AdDescription from "../components/AdDescription";
import AdAttributes from "../components/AdAttributes";
import AdContact from "../components/AdContact";
import AdDetailsSkeleton from "../components/AdDetailsSkeleton";
import Footer from "../components/Footer";

const AdDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [ad, setAd] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  /*
   * FETCH AD
   */
  useEffect(() => {
    let cancelled = false;

    const fetchAd = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAdById(id);

        if (!cancelled) {
          setAd(response.data?.data || null);
        }
      } catch (err) {
        console.error("Failed to fetch ad:", err);

        if (!cancelled) {
          setError(
            err.response?.data?.message || "Unable to load this listing.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    if (id) {
      fetchAd();
    } else {
      setLoading(false);
      setError("Invalid listing.");
    }

    return () => {
      cancelled = true;
    };
  }, [id]);

  /*
   * PROMOTION
   */
  const isPromotionActive = (expiresAt) => {
    if (!expiresAt) {
      return false;
    }

    return new Date(expiresAt).getTime() > Date.now();
  };

  const promotion = useMemo(() => {
    const data = ad?.promotion;

    if (!data) {
      return null;
    }

    if (data.isSuperTop && isPromotionActive(data.superTopExpiresAt)) {
      return "SUPER TOP";
    }

    if (data.isTop && isPromotionActive(data.topExpiresAt)) {
      return "TOP";
    }

    if (data.isBoosted && isPromotionActive(data.boostExpiresAt)) {
      return "BOOST";
    }

    return null;
  }, [ad]);

  /*
   * NORMALISE OPTIONAL LISTS
   */
  const parseList = (value) => {
    if (Array.isArray(value)) {
      return value.map((item) => String(item).trim()).filter(Boolean);
    }

    if (typeof value !== "string") {
      return [];
    }

    const trimmed = value.trim();

    if (!trimmed) {
      return [];
    }

    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
      try {
        const parsed = JSON.parse(trimmed);

        if (Array.isArray(parsed)) {
          return parsed.map((item) => String(item).trim()).filter(Boolean);
        }
      } catch {
        // Fall back to comma-separated values.
      }
    }

    return trimmed
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  };

  const services = useMemo(() => parseList(ad?.services), [ad]);
  const attentionTo = useMemo(() => parseList(ad?.attentionTo), [ad]);
  const placeOfService = useMemo(() => parseList(ad?.placeOfService), [ad]);

  /*
   * ATTRIBUTES
   *
   * Keep this aligned with the simplified Create/Edit forms:
   * Category + Age + Location only.
   */
  const attributes = useMemo(() => {
    if (!ad) {
      return [];
    }

    return [
      {
        label: "Category",
        value: ad.category,
      },
      {
        label: "Age",
        value: ad.age ? `${ad.age} years` : "",
      },
      {
        label: "City",
        value: ad.location?.city,
      },
      {
        label: "State",
        value: ad.location?.state,
      },
      {
        label: "Country",
        value: ad.location?.country,
      },
    ].filter((item) => item.value);
  }, [ad]);

  /*
   * POSTED DATE
   */
  const postedDate = useMemo(() => {
    if (!ad?.createdAt) {
      return "—";
    }

    const date = new Date(ad.createdAt);

    if (Number.isNaN(date.getTime())) {
      return "—";
    }

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }, [ad]);

  /*
   * SEO
   */
 const seoTitle = ad?.title
  ? `${ad.title} in ${ad.location?.city || "India"}`
  : "Escort Services & Call Girls in India";

const seoDescription = ad?.description
  ? `${ad.description} ${
      ad.location?.city
        ? `Escort services and listings in ${ad.location.city}, India.`
        : ""
    }`
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 160)
  : `Explore ${ad?.category || "escort"} listings on Adora India.`;

  /*
   * NAVIGATION
   */

  const handleShare = async () => {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: ad?.title || "Listing",
          text: "Check out this listing on Adora",
          url,
        });

        return;
      }

      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);

        setCopied(true);

        setTimeout(() => {
          setCopied(false);
        }, 2000);

        return;
      }

      window.prompt("Copy this listing URL:", url);
    } catch (err) {
      if (err?.name === "AbortError") {
        return;
      }

      console.error("Share failed:", err);
    }
  };

  const handleReport = () => {
    if (!id) {
      return;
    }

    navigate(`/report/${id}`);
  };

  const handleCategoryClick = () => {
    if (!ad?.category) {
      return;
    }

    navigate(`/category/${slugify(ad.category)}`);
  };

  const handleCityClick = () => {
    if (!ad?.location?.city) {
      return;
    }

    navigate(`/ads?city=${encodeURIComponent(ad.location.city)}`);
  };

  /*
   * LOADING
   */
  if (loading) {
    return <AdDetailsSkeleton />;
  }

  /*
   * ERROR
   */
  if (error || !ad) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#09090b] px-4 text-white">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/20">
            <ShieldAlert size={26} className="text-white/45" />
          </div>

          <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.25em] text-violet-300/60">
            Adora India
          </p>

          <h1 className="mt-2 text-2xl font-black tracking-tight">
            Listing unavailable
          </h1>

          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-white/45">
            {error || "This listing could not be found or is no longer available."}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold transition hover:border-white/20 hover:bg-white/[0.08]"
            >
              Retry
            </button>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold transition hover:border-white/20 hover:bg-white/[0.08]"
            >
              Go Back
            </button>

            <button
              type="button"
              onClick={() => navigate("/")}
              className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-black transition hover:bg-zinc-200"
            >
              Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const city = ad.location?.city;
  const state = ad.location?.state;
  const country = ad.location?.country;
  const area = ad.location?.area;

  const locationText = [area, city, state, country]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#09090b] text-white">
      <SEO
  title={seoTitle}
  description={seoDescription}
  canonical={`https://adoraindia.com/ads/${ad._id}`}
/>

      {/* =========================================================
          TOP BAR
      ========================================================= */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#09090b]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="group inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-white/55 transition hover:bg-white/[0.05] hover:text-white"
          >
            <ArrowLeft
              size={18}
              className="transition-transform group-hover:-translate-x-0.5"
            />
            <span className="hidden sm:inline">Back</span>
          </button>

          <div className="flex min-w-0 items-center gap-2">
            <span className="hidden text-[10px] font-bold uppercase tracking-[0.25em] text-white/25 sm:inline">
              Adora
            </span>

            {promotion && (
              <span className="truncate rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-violet-200">
                {promotion}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-sm font-semibold text-white/60 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
          >
            {copied ? <Check size={16} /> : <Share2 size={16} />}
            <span className="hidden sm:inline">
              {copied ? "Copied" : "Share"}
            </span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-16 pt-5 sm:px-6 sm:pt-7 lg:px-8 lg:pb-24">
        {/* =========================================================
            BREADCRUMB
        ========================================================= */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex min-w-0 items-center gap-2 overflow-hidden text-xs text-white/35"
        >
          <button
            type="button"
            onClick={() => navigate("/")}
            className="shrink-0 transition hover:text-violet-300"
          >
            Home
          </button>

          <span className="shrink-0 text-white/15">/</span>

          <button
            type="button"
            onClick={handleCategoryClick}
            className="max-w-40 truncate transition hover:text-violet-300 sm:max-w-none"
          >
            {ad.category || "Category"}
          </button>

          {city && (
            <>
              <span className="shrink-0 text-white/15">/</span>

              <button
                type="button"
                onClick={handleCityClick}
                className="max-w-40 truncate transition hover:text-violet-300 sm:max-w-none"
              >
                {city}
              </button>
            </>
          )}
        </nav>

        {/* =========================================================
            HERO
        ========================================================= */}
        <section className="grid gap-6 lg:grid-cols-[minmax(0,1.18fr)_minmax(360px,0.82fr)] lg:gap-8">
          {/* GALLERY */}
          <div className="min-w-0">
            <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] shadow-2xl shadow-black/20">
              <AdGallery
                images={ad.images || []}
                title={ad.title}
                promotion={promotion}
              />
            </div>
          </div>

          {/* SUMMARY */}
          <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
            <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] shadow-2xl shadow-black/20">
              <div className="p-5 sm:p-6">
                <div className="mb-5 flex flex-wrap items-center gap-2">
                  {ad.category && (
                    <button
                      type="button"
                      onClick={handleCategoryClick}
                      className="rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-violet-200 transition hover:border-violet-400/35 hover:bg-violet-500/15"
                    >
                      {ad.category}
                    </button>
                  )}

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold text-white/45">
                    <Clock3 size={12} />
                    Posted {postedDate}
                  </span>
                </div>

                <AdHeader ad={ad} />

                {/* QUICK FACTS */}
                <div className="mt-6 grid grid-cols-2 gap-2.5">
                  {ad.age && (
                    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.035] p-4">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/30">
                        Age
                      </p>
                      <p className="mt-1.5 text-base font-bold text-white">
                        {ad.age}
                      </p>
                    </div>
                  )}

                  {city && (
                    <button
                      type="button"
                      onClick={handleCityClick}
                      className="rounded-2xl border border-white/[0.07] bg-white/[0.035] p-4 text-left transition hover:border-violet-400/20 hover:bg-violet-500/[0.04]"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/30">
                        Location
                      </p>
                      <p className="mt-1.5 flex items-center gap-1.5 truncate text-sm font-bold text-white">
                        <MapPin size={14} className="shrink-0 text-violet-300" />
                        {city}
                      </p>
                    </button>
                  )}
                </div>

                {/* LOCATION SUMMARY */}
                {locationText && (
                  <div className="mt-2.5 flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] px-4 py-3.5">
                    <MapPin
                      size={17}
                      className="mt-0.5 shrink-0 text-violet-300"
                    />

                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white/75">
                        {city || "Location"}
                      </p>

                      <p className="mt-1 truncate text-xs leading-5 text-white/35">
                        {locationText}
                      </p>
                    </div>
                  </div>
                )}

                {/* DIRECT CONTACT — visible immediately, no click-to-reveal */}
                <div className="mt-5 rounded-2xl border border-violet-400/15 bg-violet-500/[0.05] p-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-300/70">
                        Contact
                      </p>
                      <p className="mt-1 text-sm font-bold text-white">
                        Contact advertiser
                      </p>
                    </div>
                  </div>

                  <AdContact
                    contact={ad.contact || {}}
                    adTitle={ad.title}
                  />
                </div>
              </div>
            </div>
          </aside>
        </section>

        {/* =========================================================
            ABOUT
        ========================================================= */}
        <section className="mt-12 border-t border-white/[0.08] pt-10">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
            <div className="min-w-0">
              <div className="mb-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-violet-300/60">
                  About this listing
                </p>

                <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                  {ad.title || "Listing details"}
                </h2>
              </div>

              <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-7">
                <AdDescription description={ad.description} />
              </div>
            </div>

            <div className="lg:sticky lg:top-24">
              <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6">
                <div className="mb-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300/60">
                    Quick facts
                  </p>
                  <h3 className="mt-2 text-lg font-bold">Listing overview</h3>
                </div>

                <AdAttributes attributes={attributes} />
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            OPTIONAL DETAILS
        ========================================================= */}
        {(services.length > 0 ||
          attentionTo.length > 0 ||
          placeOfService.length > 0) && (
          <section className="mt-12 border-t border-white/[0.08] pt-10">
            <div className="mb-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-violet-300/60">
                Additional information
              </p>

              <h2 className="mt-2 text-2xl font-black tracking-tight">
                Listing details
              </h2>

              <p className="mt-2 text-sm text-white/35">
                Optional information added by the advertiser.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {services.length > 0 && (
                <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10">
                      <BriefcaseBusiness
                        size={19}
                        className="text-violet-300"
                      />
                    </div>

                    <div>
                      <h3 className="font-bold">Services</h3>
                      <p className="mt-0.5 text-[11px] text-white/30">
                        Listed by advertiser
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {services.map((service) => (
                      <span
                        key={service}
                        className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-xs font-medium text-white/60"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {attentionTo.length > 0 && (
                <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10">
                      <UserRound size={19} className="text-violet-300" />
                    </div>

                    <div>
                      <h3 className="font-bold">Attention to</h3>
                      <p className="mt-0.5 text-[11px] text-white/30">
                        Audience information
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {attentionTo.map((item) => (
                      <span
                        key={item}
                        className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-xs font-medium text-white/60"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {placeOfService.length > 0 && (
                <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10">
                      <Building2 size={19} className="text-violet-300" />
                    </div>

                    <div>
                      <h3 className="font-bold">Place of service</h3>
                      <p className="mt-0.5 text-[11px] text-white/30">
                        Location preferences
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {placeOfService.map((item) => (
                      <span
                        key={item}
                        className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-xs font-medium text-white/60"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* =========================================================
            LOCATION
        ========================================================= */}
        {ad.location && (city || state || country || area) && (
          <section className="mt-12 border-t border-white/[0.08] pt-10">
            <div className="mb-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-violet-300/60">
                Location
              </p>

              <h2 className="mt-2 text-2xl font-black tracking-tight">
                Where this listing is located
              </h2>
            </div>

            <button
              type="button"
              onClick={handleCityClick}
              className="group flex w-full max-w-3xl items-center gap-4 rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 text-left transition hover:border-violet-400/20 hover:bg-violet-500/[0.035] sm:p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-500/10">
                <MapPin size={21} className="text-violet-300" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-white">
                  {city || "Location available"}
                </p>

                <p className="mt-1 text-xs leading-5 text-white/35">
                  {[area, state, country].filter(Boolean).join(", ")}
                </p>
              </div>

              {city && (
                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-white/25 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-300"
                />
              )}
            </button>
          </section>
        )}


        {/* =========================================================
            SHARE / REPORT
        ========================================================= */}
        <section className="mt-10 border-t border-white/[0.08] pt-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3 text-sm font-semibold text-white/55 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
            >
              {copied ? <Check size={17} /> : <Share2 size={17} />}
              {copied ? "Link copied" : "Share listing"}
            </button>

            <button
              type="button"
              onClick={handleReport}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-400/15 bg-red-500/[0.035] px-4 py-3 text-sm font-semibold text-red-300/80 transition hover:border-red-400/30 hover:bg-red-500/[0.08] hover:text-red-200"
            >
              <ShieldAlert size={17} />
              Report listing
            </button>
          </div>
        </section>

        {/* =========================================================
            RELATED
        ========================================================= */}
        {ad.category && (
          <section className="mt-12 overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-r from-violet-500/[0.07] via-white/[0.025] to-transparent p-6 text-center sm:p-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/30">
              Keep exploring
            </p>

            <h2 className="mt-2 text-xl font-black sm:text-2xl">
              More listings in {ad.category}
            </h2>

            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleCategoryClick}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-black transition hover:bg-zinc-200"
              >
                Browse {ad.category}
                <ArrowUpRight size={16} />
              </button>

              {city && (
                <button
                  type="button"
                  onClick={handleCityClick}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white/65 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                >
                  <MapPin size={16} />
                  More in {city}
                </button>
              )}
            </div>
          </section>
        )}

        {/* =========================================================
            SAFETY
        ========================================================= */}
        <section className="mt-10 overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02]">
          <div className="border-b border-white/[0.07] bg-violet-500/[0.06] px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <ShieldAlert size={19} className="text-violet-300" />
              <h2 className="font-bold">Safety tips</h2>
            </div>
          </div>

          <div className="px-5 py-6 sm:px-6">
            <ul className="grid gap-4 text-sm leading-6 text-white/50 sm:grid-cols-2">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-300" />
                <span>
                  Never share passwords, OTPs, or sensitive account information.
                </span>
              </li>

              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-300" />
                <span>
                  Be cautious of requests for unusual advance payments or
                  deposits.
                </span>
              </li>

              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-300" />
                <span>
                  Verify important details independently before making decisions.
                </span>
              </li>

              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-300" />
                <span>
                  Report suspicious or prohibited content to the platform.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* =========================================================
            PLATFORM NOTE
        ========================================================= */}
        <section className="mt-10 border-t border-white/[0.08] pt-8">
          <div className="max-w-5xl text-sm leading-7 text-white/35">
            <h2 className="font-bold text-white/60">About listings on Adora</h2>

            <p className="mt-3">
              Adora is a classifieds platform that allows users to publish and
              discover listings. Information in individual listings is supplied
              by advertisers and should be evaluated independently by users.
            </p>

            <p className="mt-3">
              Users are responsible for complying with applicable laws and the
              platform's Terms and Conditions when creating, viewing, or
              interacting with listings.
            </p>

            <p className="mt-3">
              Adora may review, restrict, remove, or disable listings that
              violate applicable law or platform policies.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AdDetails;
