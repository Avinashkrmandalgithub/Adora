import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Check,
  Coins,
  Crown,
  Loader2,
  Rocket,
  Sparkles,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

const promotions = [
  {
    key: "BOOST",
    name: "Boost",
    credits: 10,
    duration: "1 day",
    description: "Give your ad a visibility boost.",
    icon: Rocket,
  },
  {
    key: "TOP",
    name: "Top",
    credits: 25,
    duration: "3 days",
    description: "Place your ad higher in search results.",
    icon: Sparkles,
    popular: true,
  },
  {
    key: "SUPER_TOP",
    name: "Super Top",
    credits: 50,
    duration: "7 days",
    description: "Maximum visibility for your advertisement.",
    icon: Crown,
  },
];

const PromoteAd = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [ad, setAd] = useState(null);
  const [balance, setBalance] = useState(0);
  const [selected, setSelected] = useState("BOOST");

  const [loading, setLoading] = useState(true);
  const [promoting, setPromoting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [adResponse, creditsResponse] = await Promise.all([
        api.get(`/ads/${id}`),
        api.get("/credits"),
      ]);

      setAd(adResponse.data?.data);

      setBalance(
        creditsResponse.data?.data?.credits ??
          creditsResponse.data?.data?.balance ??
          0,
      );
    } catch (error) {
      console.error("Failed to load promotion data:", error);

      setError(
        error.response?.data?.message || "Unable to load promotion details.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const handlePromote = async () => {
    const promotion = promotions.find((item) => item.key === selected);

    if (!promotion) return;

    if (balance < promotion.credits) {
      setError(
        `You need ${promotion.credits} credits, but you only have ${balance}.`,
      );
      return;
    }

    try {
      setPromoting(true);
      setError("");
      setSuccess("");

      /*
       * Backend promotion endpoint.
       *
       * If your existing backend route uses a different
       * path/body, we will adjust it after testing.
       */
      await api.post(`/ads/${id}/promote`, {
        type: promotion.key,
      });

      setSuccess(
        `${promotion.name} activated successfully for ${promotion.duration}!`,
      );

      await fetchData();
    } catch (error) {
      console.error("Promotion error:", error);

      setError(error.response?.data?.message || "Unable to promote this ad.");
    } finally {
      setPromoting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#09090b] text-zinc-400">
        <Loader2 size={25} className="animate-spin" />
      </div>
    );
  }

  if (!ad) {
    return (
      <div className="min-h-screen bg-[#09090b] px-6 py-10 text-white">
        <div className="mx-auto max-w-4xl">
          <button
            onClick={() => navigate("/my-ads")}
            className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
          >
            <ArrowLeft size={18} />
            Back to My Ads
          </button>

          <div className="mt-10 rounded-2xl border border-red-500/20 bg-red-500/10 p-5 text-red-300">
            {error || "Ad not found."}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      {/* Header */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center px-6 py-5">
          <button
            onClick={() => navigate("/my-ads")}
            className="flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
          >
            <ArrowLeft size={18} />
            Back to My Ads
          </button>

          <h1 className="ml-6 text-xl font-semibold">Promote Ad</h1>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        {/* Heading */}
        <div className="mb-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            Increase visibility
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight">
            Promote your ad
          </h2>

          <p className="mt-2 text-zinc-400">
            Choose a promotion to get your listing more visibility.
          </p>
        </div>

        {/* Ad Preview + Balance */}
        <div className="mb-8 grid gap-5 md:grid-cols-[1fr_auto]">
          <div className="flex gap-4 rounded-2xl border border-white/10 bg-[#111114] p-4">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-black">
              {ad.images?.[0]?.url ? (
                <img
                  src={ad.images[0].url}
                  alt={ad.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-zinc-600">
                  No image
                </div>
              )}
            </div>

            <div className="min-w-0">
              <p className="text-xs uppercase tracking-wider text-zinc-500">
                {ad.category || "Other"}
              </p>

              <h3 className="mt-1 truncate text-lg font-semibold">
                {ad.title}
              </h3>

              <p className="mt-2 line-clamp-2 text-sm text-zinc-500">
                {ad.description}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111114] px-6 py-5 md:min-w-[190px]">
            <p className="text-sm text-zinc-500">Available credits</p>

            <div className="mt-2 flex items-center gap-2">
              <Coins size={20} />

              <span className="text-2xl font-bold">{balance}</span>
            </div>
          </div>
        </div>

        {/* Promotion options */}
        <div className="grid gap-5 md:grid-cols-3">
          {promotions.map((promotion) => {
            const Icon = promotion.icon;
            const isSelected = selected === promotion.key;
            const canAfford = balance >= promotion.credits;

            return (
              <button
                key={promotion.key}
                type="button"
                onClick={() => {
                  setSelected(promotion.key);
                  setError("");
                  setSuccess("");
                }}
                className={`relative text-left rounded-2xl border p-6 transition ${
                  isSelected
                    ? "border-white/40 bg-[#18181b]"
                    : "border-white/10 bg-[#111114] hover:border-white/20"
                }`}
              >
                {promotion.popular && (
                  <span className="absolute right-4 top-4 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-black">
                    Popular
                  </span>
                )}

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                    isSelected
                      ? "bg-white text-black"
                      : "bg-white/5 text-zinc-300"
                  }`}
                >
                  <Icon size={21} />
                </div>

                <h3 className="mt-5 text-xl font-semibold">{promotion.name}</h3>

                <p className="mt-2 text-sm leading-6 text-zinc-500">
                  {promotion.description}
                </p>

                <div className="mt-6 flex items-end justify-between">
                  <div>
                    <span className="text-2xl font-bold">
                      {promotion.credits}
                    </span>

                    <span className="ml-1 text-sm text-zinc-500">credits</span>
                  </div>

                  <span className="text-sm text-zinc-500">
                    {promotion.duration}
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-2 text-xs">
                  {canAfford ? (
                    <>
                      <Check size={14} />
                      <span className="text-zinc-400">You can afford this</span>
                    </>
                  ) : (
                    <span className="text-red-400">Not enough credits</span>
                  )}
                </div>

                {isSelected && (
                  <div className="absolute right-5 bottom-5 flex h-5 w-5 items-center justify-center rounded-full bg-white text-black">
                    <Check size={13} />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Messages */}
        {error && (
          <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        {success && (
          <div className="mt-6 rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-300">
            {success}
          </div>
        )}

        {/* Bottom */}
        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#111114] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-zinc-500">Selected promotion</p>

            <p className="mt-1 text-lg font-semibold">
              {promotions.find((item) => item.key === selected)?.name}
            </p>
          </div>

          <button
            onClick={handlePromote}
            disabled={
              promoting ||
              balance <
                (promotions.find((item) => item.key === selected)?.credits || 0)
            }
            className="flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3 font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {promoting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Activating...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Promote Ad
              </>
            )}
          </button>
        </div>
      </main>
    </div>
  );
};

export default PromoteAd;
