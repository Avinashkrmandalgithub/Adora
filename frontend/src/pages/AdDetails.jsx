import { useEffect, useMemo, useState } from "react";

import {
  ArrowLeft,
  Heart,
  MapPin,
  Share2,
  ShieldAlert,
  UserRound,
  BriefcaseBusiness,
  Building2,
  Copy,
  Check,
} from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";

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

  /* =========================================================
     FETCH AD
  ========================================================= */

  useEffect(() => {
    let cancelled = false;

    const fetchAd = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/ads/${id}`);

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

    fetchAd();

    return () => {
      cancelled = true;
    };
  }, [id]);

  /* =========================================================
     PROMOTION
  ========================================================= */

  const isPromotionActive = (expiresAt) => {
    if (!expiresAt) return false;

    return new Date(expiresAt).getTime() > Date.now();
  };

  const promotion = useMemo(() => {
    const data = ad?.promotion;

    if (!data) return null;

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

  /* =========================================================
     ATTRIBUTES
  ========================================================= */

  const attributes = useMemo(() => {
    if (!ad) return [];

    return [
      {
        label: "Category",
        value: ad.category,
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

  /* =========================================================
     POSTED DATE
  ========================================================= */

  const postedDate = useMemo(() => {
    if (!ad?.createdAt) return "—";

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

  /* =========================================================
     SHARE
  ========================================================= */

  const handleShare = async () => {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: ad?.title || "Listing",
          text: `Check out this listing on Adora`,
          url,
        });

        return;
      }

      await navigator.clipboard.writeText(url);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      console.error("Share failed:", err);
    }
  };

  /* =========================================================
     REPORT
  ========================================================= */

  const handleReport = () => {
    // Replace this with your report modal/API later.
    navigate(`/report/${ad?.id || id}`);
  };

  /* =========================================================
     CATEGORY NAVIGATION
  ========================================================= */

  const handleCategoryClick = () => {
    if (!ad?.category) return;

    const categorySlug = ad.category.toLowerCase().trim().replace(/\s+/g, "-");

    navigate(`/category/${categorySlug}`);
  };

  /* =========================================================
     LOCATION NAVIGATION
  ========================================================= */

  const handleCityClick = () => {
    if (!ad?.location?.city) return;

    const citySlug = ad.location.city.toLowerCase().trim().replace(/\s+/g, "-");

    navigate(`/city/${citySlug}`);
  };

  /* =========================================================
     LOADING
  ========================================================= */

  if (loading) {
    return <AdDetailsSkeleton />;
  }

  /* =========================================================
     ERROR
  ========================================================= */

  if (error || !ad) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0b0b0f] px-4 text-white">
        <div className="max-w-md text-center">
          <p className="text-sm text-white/50">
            {error || "Listing not found."}
          </p>

          <div className="mt-6 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
            >
              Go Back
            </button>

            <button
              type="button"
              onClick={() => navigate("/")}
              className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
            >
              Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* =========================================================
     SAFE DATA FALLBACKS
  ========================================================= */

  const services = Array.isArray(ad.services) ? ad.services : [];

  const availableFor = Array.isArray(ad.availableFor)
    ? ad.availableFor
    : ad.availableFor
      ? [ad.availableFor]
      : [];

  const placeOfService = Array.isArray(ad.placeOfService)
    ? ad.placeOfService
    : ad.placeOfService
      ? [ad.placeOfService]
      : [];

  const tags = Array.isArray(ad.tags) ? ad.tags : [];

  return (
    <div className="min-h-screen bg-[#0b0b0f] text-white">
      {/* =====================================================
          TOP NAVIGATION
      ===================================================== */}

      <div className="border-b border-white/10 bg-[#0b0b0f]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-white/60 transition hover:bg-white/5 hover:text-white"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/60 transition hover:bg-white/10 hover:text-white"
          >
            {copied ? (
              <>
                <Check size={16} />
                Copied
              </>
            ) : (
              <>
                <Share2 size={16} />
                Share
              </>
            )}
          </button>
        </div>
      </div>

      {/* =====================================================
          MAIN
      ===================================================== */}

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-10">
        {/* ===================================================
            BREADCRUMB
        =================================================== */}

        <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-white/40">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="transition hover:text-violet-300"
          >
            Home
          </button>

          <span>/</span>

          <button
            type="button"
            onClick={handleCategoryClick}
            className="transition hover:text-violet-300"
          >
            {ad.category || "Category"}
          </button>

          {ad.location?.city && (
            <>
              <span>/</span>

              <button
                type="button"
                onClick={handleCityClick}
                className="transition hover:text-violet-300"
              >
                {ad.location.city}
              </button>
            </>
          )}
        </div>

        {/* ===================================================
            POSTED INFO
        =================================================== */}

        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-white/40">
          <span>Posted on {postedDate}</span>

          {ad.id && (
            <>
              <span>•</span>
              <span>Ad ID: {ad.id}</span>
            </>
          )}

          {promotion && (
            <>
              <span>•</span>

              <span className="rounded-full bg-violet-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-violet-300">
                {promotion}
              </span>
            </>
          )}
        </div>

        {/* ===================================================
            HERO / GALLERY + DETAILS
        =================================================== */}

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Gallery */}
          <div className="min-w-0">
            <AdGallery
              images={ad.images || []}
              title={ad.title}
              promotion={promotion}
            />
          </div>

          {/* Details */}
          <div className="flex min-w-0 flex-col gap-5">
            <AdHeader ad={ad} />

            <AdDescription description={ad.description} />

            <AdAttributes attributes={attributes} />

            <AdContact contact={ad.contact || {}} />
          </div>
        </div>

        {/* ===================================================
            ABOUT / DESCRIPTION
        =================================================== */}

        <section className="mt-12 border-t border-white/10 pt-10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10">
              <Heart size={20} className="text-violet-400" />
            </div>

            <h2 className="text-2xl font-bold">About this listing</h2>
          </div>

          <div className="mt-6 max-w-4xl">
            <p className="whitespace-pre-line text-sm leading-7 text-white/65">
              {ad.description ||
                "No additional description has been provided for this listing."}
            </p>
          </div>

          {/* Tags */}
          {tags.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/60"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </section>

        {/* ===================================================
            SERVICES
        =================================================== */}

        {services.length > 0 && (
          <section className="mt-10 border-t border-white/10 pt-10">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10">
                <Heart size={20} className="text-violet-400" />
              </div>

              <div>
                <h2 className="text-2xl font-bold">Services</h2>

                <p className="mt-1 text-xs text-white/35">
                  Services or features mentioned in this listing
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {services.map((service) => (
                <span
                  key={service}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white/65"
                >
                  {service}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* ===================================================
            AVAILABLE FOR
        =================================================== */}

        {availableFor.length > 0 && (
          <section className="mt-10 border-t border-white/10 pt-10">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10">
                <UserRound size={20} className="text-violet-400" />
              </div>

              <h2 className="text-2xl font-bold">Available for</h2>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {availableFor.map((item) => (
                <span
                  key={item}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white/65"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* ===================================================
            PLACE OF SERVICE
        =================================================== */}

        {placeOfService.length > 0 && (
          <section className="mt-10 border-t border-white/10 pt-10">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10">
                <Building2 size={20} className="text-violet-400" />
              </div>

              <h2 className="text-2xl font-bold">Place of service</h2>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {placeOfService.map((item) => (
                <span
                  key={item}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white/65"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* ===================================================
            LOCATION
        =================================================== */}

        {ad.location && (
          <section className="mt-10 border-t border-white/10 pt-10">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10">
                <MapPin size={20} className="text-violet-400" />
              </div>

              <div>
                <h2 className="text-2xl font-bold">Location</h2>

                <p className="mt-1 text-xs text-white/35">Listing location</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCityClick}
              className="mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-left transition hover:border-violet-400/30 hover:bg-violet-500/5"
            >
              <MapPin size={18} className="text-violet-400" />

              <div>
                <p className="text-sm font-semibold text-white">
                  {ad.location.city}
                </p>

                <p className="mt-1 text-xs text-white/40">
                  {[ad.location.state, ad.location.country]
                    .filter(Boolean)
                    .join(", ")}
                </p>
              </div>
            </button>
          </section>
        )}

        {/* ===================================================
            CONTACT
        =================================================== */}

        <section className="mt-10 border-t border-white/10 pt-10">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold">Contact advertiser</h2>

            <p className="mt-2 text-sm text-white/40">
              Use the available contact options for this listing.
            </p>

            <div className="mt-7">
              <AdContact contact={ad.contact || {}} />
            </div>
          </div>
        </section>

        {/* ===================================================
            SHARE + REPORT
        =================================================== */}

        <section className="mt-10 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-3 text-sm text-white/60 transition hover:text-white"
            >
              {copied ? <Check size={19} /> : <Share2 size={19} />}

              {copied ? "Link copied" : "Share listing"}
            </button>

            <button
              type="button"
              onClick={handleReport}
              className="inline-flex items-center gap-2 text-sm text-red-400 transition hover:text-red-300"
            >
              <ShieldAlert size={18} />
              Report listing
            </button>
          </div>
        </section>

        {/* ===================================================
            RELATED CATEGORY
        =================================================== */}

        {ad.category && (
          <section className="mt-10 py-6 text-center">
            <p className="text-sm text-white/45">Browse more listings in</p>

            <button
              type="button"
              onClick={handleCategoryClick}
              className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-violet-300 transition hover:text-violet-200"
            >
              {ad.category}
              <ArrowLeft size={18} className="rotate-180" />
            </button>

            {ad.location?.city && (
              <button
                type="button"
                onClick={handleCityClick}
                className="mt-2 block w-full text-sm text-white/40 transition hover:text-violet-300"
              >
                View listings in {ad.location.city}
              </button>
            )}
          </section>
        )}

        {/* ===================================================
            OFFICIAL REPORTING CHANNELS
        =================================================== */}

        <section className="mt-10 rounded-2xl border border-red-400/30 bg-red-500/[0.03] p-6">
          <div className="flex items-start gap-4">
            <ShieldAlert size={22} className="mt-0.5 shrink-0 text-red-400" />

            <div>
              <h2 className="text-lg font-bold text-white">
                Official reporting channels
              </h2>

              <p className="mt-2 text-sm leading-6 text-white/55">
                If you believe this listing violates the platform rules,
                contains misleading information, uses your content without
                permission, or involves suspicious activity, please report it
                through the platform's official reporting process.
              </p>

              <button
                type="button"
                onClick={handleReport}
                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-300 transition hover:bg-red-500/15"
              >
                <ShieldAlert size={16} />
                Report this listing
              </button>
            </div>
          </div>
        </section>

        {/* ===================================================
            SAFETY TIPS
        =================================================== */}

        <section className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
          <div className="border-b border-white/10 bg-violet-500/10 px-6 py-4">
            <div className="flex items-center gap-3">
              <ShieldAlert size={20} className="text-violet-300" />

              <h2 className="text-lg font-bold">Safety tips</h2>
            </div>
          </div>

          <div className="px-6 py-6">
            <ul className="space-y-3 text-sm leading-6 text-white/55">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                Never share passwords, OTPs, or sensitive account information.
              </li>

              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                Be cautious of requests for unusual advance payments or
                deposits.
              </li>

              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                Verify important details independently before making decisions.
              </li>

              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                Report suspicious or prohibited content to the platform.
              </li>
            </ul>
          </div>
        </section>

        {/* ===================================================
            PLATFORM DISCLAIMER
        =================================================== */}

        <section className="mt-10 border-t border-white/10 pt-8">
          <div className="max-w-5xl text-sm leading-7 text-white/40">
            <h2 className="font-bold text-white/70">About listings on Adora</h2>

            <p className="mt-4">
              Adora is a classifieds platform that allows users to publish and
              discover listings. Information in individual listings is supplied
              by advertisers and should be evaluated independently by users.
            </p>

            <p className="mt-4">
              Users are responsible for complying with applicable laws and the
              platform's Terms and Conditions when creating, viewing, or
              interacting with listings.
            </p>

            <p className="mt-4">
              Adora may review, restrict, remove, or disable listings that
              violate applicable law or platform policies.
            </p>
          </div>
        </section>

        {/* ===================================================
            POSTED INFO
        =================================================== */}

        <div className="mt-10 border-t border-white/10 pt-5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-white/25">
            <span>Posted on {postedDate}</span>

            {ad.id && (
              <>
                <span>•</span>
                <span>Listing ID: {ad.id}</span>
              </>
            )}
          </div>
        </div>
      </main>

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <Footer />
    </div>
  );
};

export default AdDetails;
