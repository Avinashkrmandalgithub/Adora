import { useEffect, useMemo, useState } from "react";

import {
  ArrowLeft,
  Building2,
  BriefcaseBusiness,
  Check,
  ChevronDown,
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
   * ATTRIBUTES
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
    ? `${ad.title}${ad.location?.city ? ` in ${ad.location.city}` : ""}`
    : "Listing";

  const seoDescription = ad?.description
    ? ad.description.slice(0, 155)
    : `View ${ad?.title || "this listing"} on Adora India${
        ad?.location?.city ? ` in ${ad.location.city}` : ""
      }.`;

  /*
   * SCROLL TO CONTACT
   */
  const handleContactClick = () => {
    const contactSection = document.getElementById("contact-section");

    if (!contactSection) {
      return;
    }

    contactSection.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  /*
   * SHARE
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

  /*
   * REPORT
   */
  const handleReport = () => {
    if (!id) {
      return;
    }

    navigate(`/report/${id}`);
  };

  /*
   * CATEGORY NAVIGATION
   */
  const handleCategoryClick = () => {
    if (!ad?.category) {
      return;
    }

    navigate(`/category/${slugify(ad.category)}`);
  };

  /*
   * LOCATION NAVIGATION
   */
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
      <div className="flex min-h-screen items-center justify-center bg-[#0b0b0f] px-4 text-white">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
            <ShieldAlert size={24} className="text-white/50" />
          </div>

          <h1 className="mt-5 text-xl font-bold">Listing unavailable</h1>

          <p className="mt-2 text-sm leading-6 text-white/45">
            {error || "Listing not found."}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
            >
              Retry
            </button>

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

  /*
   * SAFE DATA FALLBACKS
   */
  const services = Array.isArray(ad.services)
    ? ad.services.filter(Boolean)
    : [];

  const attentionTo = Array.isArray(ad.attentionTo)
    ? ad.attentionTo.filter(Boolean)
    : ad.attentionTo
      ? [ad.attentionTo]
      : [];

  const placeOfService = Array.isArray(ad.placeOfService)
    ? ad.placeOfService.filter(Boolean)
    : ad.placeOfService
      ? [ad.placeOfService]
      : [];

  return (
    <div className="min-h-screen bg-[#0b0b0f] text-white">
      <SEO
        title={seoTitle}
        description={seoDescription}
        canonical={`${window.location.origin}/ads/${ad._id}`}
      />

      {/* TOP NAVIGATION */}
      <div className="border-b border-white/10 bg-[#0b0b0f]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-white/60 transition hover:bg-white/5 hover:text-white"
          >
            <ArrowLeft size={18} />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-white/60 transition hover:border-white/20 hover:bg-white/10 hover:text-white sm:px-4"
          >
            {copied ? <Check size={16} /> : <Share2 size={16} />}

            <span>{copied ? "Copied" : "Share"}</span>
          </button>
        </div>
      </div>

      {/* MAIN */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-10">
        {/* BREADCRUMB */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-2 text-xs text-white/40"
        >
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
            className="max-w-45 truncate transition hover:text-violet-300 sm:max-w-none"
          >
            {ad.category || "Category"}
          </button>

          {ad.location?.city && (
            <>
              <span>/</span>

              <button
                type="button"
                onClick={handleCityClick}
                className="max-w-45 truncate transition hover:text-violet-300 sm:max-w-none"
              >
                {ad.location.city}
              </button>
            </>
          )}
        </nav>

        {/* POSTED INFO */}
        <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-white/40">
          <span>Posted on {postedDate}</span>

          {promotion && (
            <>
              <span>•</span>

              <span className="rounded-full bg-violet-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-violet-300">
                {promotion}
              </span>
            </>
          )}
        </div>

        {/* HERO */}
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          {/* GALLERY */}
          <div className="min-w-0">
            <AdGallery
              images={ad.images || []}
              title={ad.title}
              promotion={promotion}
            />
          </div>

          {/* DETAILS */}
          <div className="flex min-w-0 flex-col gap-5">
            <AdHeader ad={ad} />

            <AdDescription description={ad.description} />
            <AdContact contact={ad.contact || {}} adTitle={ad.title} />

            <AdAttributes attributes={attributes} />

            {/* QUICK CONTACT CTA */}
            {/* <div className="relative overflow-hidden rounded-2xl border border-violet-500/20 bg-linear-to-br from-violet-500/12 via-white/4 to-transparent p-5 sm:p-6">
              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-violet-500/10 blur-3xl" />

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-violet-300/70">
                      Get in touch
                    </p>

                    <h2 className="mt-1.5 text-lg font-bold text-white">
                      Contact advertiser
                    </h2>

                    <p className="mt-1.5 max-w-sm text-xs leading-5 text-white/45">
                      View the available contact options for this listing.
                    </p>
                  </div>

                  <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-500/10 sm:flex">
                    <Share2 size={18} className="text-violet-300" />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleContactClick}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
                >
                  View contact options
                  <ChevronDown size={16} />
                </button>
              </div>
            </div> */}
            {/* CONTACT */}
          </div>
        </div>

        {/* ABOUT LISTING */}
        <section className="mt-12 border-t border-white/10 pt-10">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold">About this listing</h2>

            <div className="mt-5 rounded-2xl border border-white/10 bg-white/3 p-5 sm:p-6">
              <p className="whitespace-pre-line text-sm leading-7 text-white/65">
                {ad.description ||
                  "No additional description has been provided for this listing."}
              </p>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        {services.length > 0 && (
          <section className="mt-10 border-t border-white/10 pt-10">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10">
                <BriefcaseBusiness size={20} className="text-violet-400" />
              </div>

              <div>
                <h2 className="text-xl font-bold sm:text-2xl">Services</h2>

                <p className="mt-1 text-xs text-white/35">
                  Services or features mentioned in this listing
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {services.map((service) => (
                <span
                  key={service}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white/65 transition hover:border-white/15 hover:bg-white/[0.07]"
                >
                  {service}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* ATTENTION TO */}
        {attentionTo.length > 0 && (
          <section className="mt-10 border-t border-white/10 pt-10">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10">
                <UserRound size={20} className="text-violet-400" />
              </div>

              <h2 className="text-xl font-bold sm:text-2xl">Attention to</h2>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {attentionTo.map((item) => (
                <span
                  key={item}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white/65 transition hover:border-white/15 hover:bg-white/[0.07]"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* PLACE OF SERVICE */}
        {placeOfService.length > 0 && (
          <section className="mt-10 border-t border-white/10 pt-10">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10">
                <Building2 size={20} className="text-violet-400" />
              </div>

              <h2 className="text-xl font-bold sm:text-2xl">
                Place of service
              </h2>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {placeOfService.map((item) => (
                <span
                  key={item}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white/65 transition hover:border-white/15 hover:bg-white/[0.07]"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* LOCATION */}
        {ad.location && (
          <section className="mt-10 border-t border-white/10 pt-10">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10">
                <MapPin size={20} className="text-violet-400" />
              </div>

              <div>
                <h2 className="text-xl font-bold sm:text-2xl">Location</h2>

                <p className="mt-1 text-xs text-white/35">Listing location</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCityClick}
              className="mt-6 flex w-full max-w-xl items-center gap-3 rounded-2xl border border-white/10 bg-white/3 px-5 py-4 text-left transition hover:border-violet-400/30 hover:bg-violet-500/5"
            >
              <MapPin size={18} className="shrink-0 text-violet-400" />

              <div className="min-w-0">
                <p className="text-sm font-semibold text-white">
                  {ad.location.city}
                </p>

                <p className="mt-1 truncate text-xs text-white/40">
                  {[ad.location.area, ad.location.state, ad.location.country]
                    .filter(Boolean)
                    .join(", ")}
                </p>
              </div>
            </button>
          </section>
        )}

        {/* CONTACT */}
        <section
          id="contact-section"
          className="mt-10 scroll-mt-8 border-t border-white/10 pt-10"
        >
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-violet-300/60">
                Contact
              </p>

              <h2 className="mt-2 text-xl font-bold sm:text-2xl">
                Contact advertiser
              </h2>

              <p className="mt-2 text-sm text-white/40">
                Use the available contact options for this listing.
              </p>
            </div>

            <div className="mt-7 rounded-2xl border border-white/10 bg-white/3 p-5 sm:p-6">
              <AdContact contact={ad.contact || {}} adTitle={ad.title} />
            </div>
          </div>
        </section>

        {/* SHARE + REPORT */}
        <section className="mt-10 border-t border-white/10 pt-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/3 px-4 py-3 text-sm font-medium text-white/60 transition hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
            >
              {copied ? <Check size={18} /> : <Share2 size={18} />}

              {copied ? "Link copied" : "Share listing"}
            </button>

            <button
              type="button"
              onClick={handleReport}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-400/20 bg-red-500/6 px-4 py-3 text-sm font-medium text-red-300 transition hover:border-red-400/30 hover:bg-red-500/10"
            >
              <ShieldAlert size={17} />
              Report listing
            </button>
          </div>
        </section>

        {/* RELATED LISTINGS */}
        {ad.category && (
          <section className="mt-10 border-t border-white/10 py-8 text-center">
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

        {/* SAFETY TIPS */}
        <section className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-white/3">
          <div className="border-b border-white/10 bg-violet-500/10 px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <ShieldAlert size={20} className="text-violet-300" />

              <h2 className="text-lg font-bold">Safety tips</h2>
            </div>
          </div>

          <div className="px-5 py-6 sm:px-6">
            <ul className="space-y-3 text-sm leading-6 text-white/55">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />

                <span>
                  Never share passwords, OTPs, or sensitive account information.
                </span>
              </li>

              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />

                <span>
                  Be cautious of requests for unusual advance payments or
                  deposits.
                </span>
              </li>

              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />

                <span>
                  Verify important details independently before making
                  decisions.
                </span>
              </li>

              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />

                <span>
                  Report suspicious or prohibited content to the platform.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* PLATFORM DISCLAIMER */}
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
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
};

export default AdDetails;
