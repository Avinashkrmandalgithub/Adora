import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Eye,
  Pencil,
  Trash2,
  Plus,
  MapPin,
  Sparkles,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

const MyAds = () => {
  const navigate = useNavigate();

  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  const fetchMyAds = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/ads/my-ads");

      setAds(response.data?.data || []);
    } catch (error) {
      console.error("Failed to fetch my ads:", error);

      setError(error.response?.data?.message || "Unable to load your ads.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyAds();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this ad?",
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      await api.delete(`/ads/${id}`);

      setAds((prev) => prev.filter((ad) => ad._id !== id));
    } catch (error) {
      console.error("Delete ad error:", error);

      alert(error.response?.data?.message || "Unable to delete this ad.");
    } finally {
      setDeletingId(null);
    }
  };

  const getLocation = (location) => {
    if (!location) return "Location unavailable";

    return (
      [location.city, location.state, location.country]
        .filter(Boolean)
        .join(", ") || "Location unavailable"
    );
  };

  const getPromotion = (ad) => {
    const promotion = ad.promotion;

    if (!promotion) return null;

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

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      {/* Main */}
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            Dashboard
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight">My Ads</h1>

          <p className="mt-2 text-zinc-400">
            Manage your listings from one place.
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-2xl border border-white/10 bg-[#111114]"
              >
                <div className="aspect-[4/3] bg-white/5" />

                <div className="space-y-3 p-5">
                  <div className="h-5 w-3/4 rounded bg-white/5" />
                  <div className="h-4 w-1/2 rounded bg-white/5" />
                  <div className="h-10 rounded bg-white/5" />
                </div>
              </div>
            ))}
          </div>
        ) : ads.length === 0 ? (
          /* Empty */
          <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#111114] px-6 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white/5">
              <Plus size={28} className="text-zinc-400" />
            </div>

            <h2 className="text-xl font-semibold">
              You haven't posted any ads yet
            </h2>

            <p className="mt-2 max-w-md text-sm text-zinc-500">
              Create your first listing and start reaching interested people.
            </p>

            <Link
              to="/create-ad"
              className="mt-6 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
            >
              Create Your First Ad
            </Link>
          </div>
        ) : (
          /* Ads */
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ads.map((ad) => {
              const promotion = getPromotion(ad);
              const image = ad.images?.[0]?.url;

              return (
                <div
                  key={ad._id}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#111114] transition hover:border-white/20"
                >
                  {/* Image */}
                  <Link to={`/ads/${ad._id}`}>
                    <div className="relative aspect-[4/3] overflow-hidden bg-black">
                      {image ? (
                        <img
                          src={image}
                          alt={ad.title}
                          className="h-full w-full object-cover transition duration-300 hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-sm text-zinc-600">
                          No image
                        </div>
                      )}

                      {promotion && (
                        <span className="absolute left-3 top-3 rounded-lg bg-white px-2.5 py-1 text-[10px] font-bold tracking-wide text-black">
                          {promotion}
                        </span>
                      )}
                    </div>
                  </Link>

                  {/* Content */}
                  <div className="p-5">
                    <div className="mb-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
                      {ad.category || "Other"}
                    </div>

                    <Link to={`/ads/${ad._id}`}>
                      <h2 className="line-clamp-1 text-lg font-semibold transition hover:text-zinc-300">
                        {ad.title}
                      </h2>
                    </Link>

                    <div className="mt-2 flex items-center gap-1.5 text-sm text-zinc-500">
                      <MapPin size={15} />
                      <span className="line-clamp-1">
                        {getLocation(ad.location)}
                      </span>
                    </div>

                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-zinc-500">
                      {ad.description}
                    </p>

                    {/* Actions */}
                    <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      <Link
                        to={`/ads/${ad._id}`}
                        className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 py-2.5 text-xs font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white"
                      >
                        <Eye size={15} />
                        View
                      </Link>

                      <Link
                        to={`/edit-ad/${ad._id}`}
                        className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 py-2.5 text-xs font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white"
                      >
                        <Pencil size={15} />
                        Edit
                      </Link>
                      <Link
                        to={`/promote-ad/${ad._id}`}
                        className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 py-2.5 text-xs font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white"
                      >
                        <Sparkles size={15} />
                        Promote
                      </Link>

                      <button
                        onClick={() => handleDelete(ad._id)}
                        disabled={deletingId === ad._id}
                        className="flex items-center justify-center gap-1.5 rounded-lg border border-red-500/20 py-2.5 text-xs font-medium text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <Trash2 size={15} />
                        {deletingId === ad._id ? "..." : "Delete"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default MyAds;
