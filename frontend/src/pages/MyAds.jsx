import { useCallback, useEffect, useState } from "react";
import {
  ArrowLeft,
  ChevronRight,
  Eye,
  FileText,
  Loader2,
  MapPin,
  MoreVertical,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { deleteAd, getMyAds } from "../services/ad.service";
import Footer from "../components/Footer";
import SEO from "../components/SEO";

const MyAds = () => {
  const navigate = useNavigate();

  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  const fetchMyAds = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMyAds();

      setAds(response.data?.data || []);
    } catch (error) {
      console.error("Failed to fetch my ads:", error);

      setError(
        error.response?.data?.message || "Unable to load your advertisements.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMyAds();
  }, [fetchMyAds]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this ad?",
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(id);
      setError("");

      await deleteAd(id);

      setAds((previous) => previous.filter((ad) => ad._id !== id));
    } catch (error) {
      console.error("Delete ad error:", error);

      setError(error.response?.data?.message || "Unable to delete this ad.");
    } finally {
      setDeletingId(null);
    }
  };

  const getLocation = (location) => {
    if (!location) {
      return "Location unavailable";
    }

    return (
      [location.city, location.state].filter(Boolean).join(", ") ||
      "Location unavailable"
    );
  };

  const getPromotion = (ad) => {
    const promotion = ad.promotion;

    if (!promotion) {
      return null;
    }

    const isActive = (date) => date && new Date(date) > new Date();

    if (promotion.isSuperTop && isActive(promotion.superTopExpiresAt)) {
      return "SUPER TOP";
    }

    if (promotion.isTop && isActive(promotion.topExpiresAt)) {
      return "TOP";
    }

    if (promotion.isBoosted && isActive(promotion.boostExpiresAt)) {
      return "BOOST";
    }

    return null;
  };

  const activeAds = ads.filter((ad) => ad.status === "active").length;

  const promotedAds = ads.filter((ad) => getPromotion(ad)).length;

  const seoTitle = "My Ads";
  const seoDescription =
    "Manage your advertisements and listings on Adora India.";

  return (
    <>
      <SEO title={seoTitle} description={seoDescription} noIndex />

      <div className="min-h-screen bg-[#09090b] text-white">
        <main className="mx-auto w-full max-w-5xl px-4 py-5 sm:px-6 sm:py-8">
          {/* Header */}
          <header className="mb-6">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                aria-label="Go back"
              >
                <ArrowLeft
                  size={18}
                  className="transition-transform group-hover:-translate-x-0.5"
                />
              </button>

              <Link
                to="/create-ad"
                className="flex h-10 items-center gap-2 rounded-xl bg-white px-4 text-xs font-bold text-black transition hover:bg-zinc-200 active:scale-[0.98]"
              >
                <Plus size={16} />
                <span>Post Ad</span>
              </Link>
            </div>

            <div className="mt-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-400">
                Dashboard
              </p>

              <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
                My Ads
              </h1>

              <p className="mt-1.5 text-sm text-zinc-500">
                Manage your listings
              </p>
            </div>
          </header>

          {/* Stats */}
          <div className="mb-6 grid grid-cols-3 overflow-hidden rounded-2xl border border-white/10 bg-[#111114]">
            <div className="border-r border-white/10 px-3 py-4 text-center sm:px-5">
              <p className="text-lg font-black sm:text-xl">
                {loading ? "—" : ads.length}
              </p>

              <p className="mt-0.5 text-[9px] font-bold uppercase tracking-wider text-zinc-600 sm:text-[10px]">
                Total
              </p>
            </div>

            <div className="border-r border-white/10 px-3 py-4 text-center sm:px-5">
              <p className="text-lg font-black text-emerald-400 sm:text-xl">
                {loading ? "—" : activeAds}
              </p>

              <p className="mt-0.5 text-[9px] font-bold uppercase tracking-wider text-zinc-600 sm:text-[10px]">
                Active
              </p>
            </div>

            <div className="px-3 py-4 text-center sm:px-5">
              <p className="text-lg font-black text-violet-400 sm:text-xl">
                {loading ? "—" : promotedAds}
              </p>

              <p className="mt-0.5 text-[9px] font-bold uppercase tracking-wider text-zinc-600 sm:text-[10px]">
                Promoted
              </p>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs text-red-300">
              <span>{error}</span>

              <button
                type="button"
                onClick={fetchMyAds}
                className="shrink-0 font-bold text-red-200 underline underline-offset-4 hover:text-white"
              >
                Retry
              </button>
            </div>
          )}

          {/* Loading */}
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="flex animate-pulse gap-3 rounded-2xl border border-white/10 bg-[#111114] p-3"
                >
                  <div className="h-24 w-24 shrink-0 rounded-xl bg-white/5 sm:h-28 sm:w-28" />

                  <div className="min-w-0 flex-1 space-y-3 py-1">
                    <div className="h-2.5 w-16 rounded bg-white/5" />
                    <div className="h-4 w-3/4 rounded bg-white/5" />
                    <div className="h-3 w-1/2 rounded bg-white/5" />

                    <div className="flex gap-2">
                      <div className="h-7 w-16 rounded-lg bg-white/5" />
                      <div className="h-7 w-16 rounded-lg bg-white/5" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : ads.length === 0 ? (
            /* Empty State */
            <div className="rounded-2xl border border-white/10 bg-[#111114] px-5 py-12 text-center sm:py-16">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]">
                <FileText size={25} className="text-zinc-500" />
              </div>

              <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-600">
                Your dashboard
              </p>

              <h2 className="mt-1.5 text-xl font-black">No ads yet</h2>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-zinc-500">
                Create your first listing and start reaching people.
              </p>

              <Link
                to="/create-ad"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold text-black transition hover:bg-zinc-200"
              >
                <Plus size={16} />
                Create Your First Ad
              </Link>
            </div>
          ) : (
            /* Ads */
            <div className="space-y-3">
              {ads.map((ad) => {
                const promotion = getPromotion(ad);
                const image = ad.images?.[0]?.url;
                const isDeleting = deletingId === ad._id;

                return (
                  <article
                    key={ad._id}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111114] transition duration-200 hover:border-white/[0.18] hover:bg-[#131316]"
                  >
                    <div className="flex min-w-0 gap-3 p-3 sm:gap-4 sm:p-4">
                      {/* Image */}
                      <Link
                        to={`/ads/${ad._id}`}
                        className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-black sm:h-28 sm:w-28"
                      >
                        {image ? (
                          <img
                            src={image}
                            alt={ad.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-[10px] text-zinc-600">
                            No image
                          </div>
                        )}

                        {promotion && (
                          <span className="absolute left-1.5 top-1.5 rounded-md bg-violet-600/90 px-1.5 py-1 text-[8px] font-black tracking-wide text-white backdrop-blur">
                            {promotion}
                          </span>
                        )}
                      </Link>

                      {/* Content */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-violet-400">
                              {ad.category || "Other"}
                            </p>

                            <Link to={`/ads/${ad._id}`} className="mt-1 block">
                              <h2 className="line-clamp-2 text-sm font-bold leading-5 tracking-tight text-white transition group-hover:text-violet-300 sm:text-base">
                                {ad.title}
                              </h2>
                            </Link>
                          </div>

                          {/* Desktop status */}
                          <span
                            className={`hidden shrink-0 rounded-full border px-2 py-1 text-[8px] font-bold uppercase tracking-wide sm:block ${
                              ad.status === "active"
                                ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                                : "border-white/10 bg-white/5 text-zinc-500"
                            }`}
                          >
                            {ad.status}
                          </span>
                        </div>

                        <div className="mt-1.5 flex min-w-0 items-center gap-1.5 text-[11px] text-zinc-500">
                          <MapPin size={13} className="shrink-0" />

                          <span className="truncate">
                            {getLocation(ad.location)}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center gap-1.5">
                          <Link
                            to={`/ads/${ad._id}`}
                            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 text-[10px] font-semibold text-zinc-300 transition hover:bg-white/[0.07] hover:text-white"
                          >
                            <Eye size={13} />
                            View
                          </Link>

                          <Link
                            to={`/edit-ad/${ad._id}`}
                            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 text-[10px] font-semibold text-zinc-300 transition hover:bg-white/[0.07] hover:text-white"
                          >
                            <Pencil size={13} />
                            Edit
                          </Link>

                          <Link
                            to={`/promote-ad/${ad._id}`}
                            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-violet-500/20 bg-violet-500/5 px-2.5 text-[10px] font-semibold text-violet-300 transition hover:bg-violet-500/10"
                          >
                            <Sparkles size={13} />
                            Promote
                          </Link>

                          {/* Desktop delete */}
                          <button
                            type="button"
                            onClick={() => handleDelete(ad._id)}
                            disabled={isDeleting}
                            className="hidden h-8 items-center gap-1.5 rounded-lg border border-red-500/20 bg-red-500/5 px-2.5 text-[10px] font-semibold text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50 sm:inline-flex"
                          >
                            {isDeleting ? (
                              <Loader2 size={13} className="animate-spin" />
                            ) : (
                              <Trash2 size={13} />
                            )}

                            {isDeleting ? "Deleting" : "Delete"}
                          </button>

                          {/* Mobile menu */}
                          <button
                            type="button"
                            onClick={() => handleDelete(ad._id)}
                            disabled={isDeleting}
                            className="ml-auto flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-500 transition hover:border-red-500/20 hover:bg-red-500/5 hover:text-red-400 sm:hidden"
                            aria-label="Delete ad"
                          >
                            {isDeleting ? (
                              <Loader2 size={14} className="animate-spin" />
                            ) : (
                              <Trash2 size={14} />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Mobile status */}
                    <div className="border-t border-white/5 px-3 py-2 sm:hidden">
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider ${
                            ad.status === "active"
                              ? "text-emerald-400"
                              : "text-zinc-600"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              ad.status === "active"
                                ? "bg-emerald-400"
                                : "bg-zinc-600"
                            }`}
                          />
                          {ad.status}
                        </span>

                        <Link
                          to={`/ads/${ad._id}`}
                          className="flex items-center gap-1 text-[9px] font-semibold text-zinc-600 transition hover:text-white"
                        >
                          Open listing
                          <ChevronRight size={12} />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </main>

        <Footer />
      </div>
    </>
  );
};

export default MyAds;
