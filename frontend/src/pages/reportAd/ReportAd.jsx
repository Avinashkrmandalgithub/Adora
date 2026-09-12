import { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  FileWarning,
  Loader2,
  ShieldAlert,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import SEO from "../../components/SEO.jsx";
import { useAuth } from "../../context/AuthContext";
import { getAdById } from "../../services/ad.service";
import { createReport } from "../../services/report.service";

const REPORT_REASONS = [
  {
    value: "Fraud or Scam",
    title: "Fraud or Scam",
    description: "Something seems deceptive or fraudulent.",
  },
  {
    value: "Misleading Information",
    title: "Misleading Information",
    description: "The listing contains inaccurate information.",
  },
  {
    value: "Prohibited Content",
    title: "Prohibited Content",
    description: "The listing appears to violate platform rules.",
  },
  {
    value: "Copyright or Intellectual Property",
    title: "Copyright or IP",
    description: "Someone may be using content without permission.",
  },
  {
    value: "Harassment or Abuse",
    title: "Harassment or Abuse",
    description: "The listing involves abusive or harmful behavior.",
  },
  {
    value: "Suspicious Activity",
    title: "Suspicious Activity",
    description: "Something about this listing seems suspicious.",
  },
  {
    value: "Other",
    title: "Other",
    description: "The issue doesn't fit the categories above.",
  },
];

const ReportAd = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [ad, setAd] = useState(null);
  const [loadingAd, setLoadingAd] = useState(true);

  const [reason, setReason] = useState("");
  const [description, setDescription] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchAd = async () => {
      try {
        setLoadingAd(true);
        setError("");

        const response = await getAdById(id);

        setAd(response.data?.data);
      } catch (error) {
        console.error("Fetch ad for report error:", error);

        setError(
          error.response?.data?.message || "Unable to load this listing.",
        );
      } finally {
        setLoadingAd(false);
      }
    };

    if (id) {
      fetchAd();
    }
  }, [id]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!reason) {
      setError("Please select a reason for reporting this listing.");
      return;
    }

    if (!user) {
      navigate("/login", {
        state: {
          from: `/report/${id}`,
        },
      });
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      await createReport({
        adId: id,
        reason,
        description: description.trim(),
      });

      setSuccess(true);
    } catch (error) {
      console.error("Submit report error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to submit report. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingAd) {
    return (
      <>
        <SEO
          title="Report Listing"
          description="Report a listing that may violate Adora India guidelines."
          noIndex
        />

        <main className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-slate-950">
          <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-red-500/10 blur-3xl" />

          <div className="relative flex min-h-[calc(100vh-80px)] items-center justify-center">
            <Loader2 size={32} className="animate-spin text-slate-400" />
          </div>
        </main>
      </>
    );
  }

  if (!ad) {
    return (
      <>
        <SEO
          title="Report Listing"
          description="Report a listing that may violate Adora India guidelines."
          noIndex
        />

        <main className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-slate-950 px-4 py-10">
          <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-red-500/10 blur-3xl" />

          <div className="relative mx-auto max-w-xl">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
            >
              <ArrowLeft size={17} />
              Go back
            </button>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center shadow-2xl backdrop-blur-xl sm:p-12">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
                <AlertCircle size={30} />
              </div>

              <h1 className="mt-6 text-2xl font-semibold text-white">
                Listing not found
              </h1>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-400">
                This listing may have been removed or is no longer available.
              </p>

              <button
                type="button"
                onClick={() => navigate("/ads")}
                className="mt-7 rounded-xl bg-white px-5 py-3 text-sm font-medium text-slate-900 transition hover:bg-slate-200"
              >
                Browse listings
              </button>
            </div>
          </div>
        </main>
      </>
    );
  }

  if (success) {
    return (
      <>
        <SEO
          title="Report Submitted"
          description="Your listing report has been submitted successfully."
          noIndex
        />

        <main className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-slate-950 px-4 py-10">
          <div className="absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />

          <div className="relative mx-auto flex min-h-[calc(100vh-160px)] max-w-xl items-center">
            <div className="w-full rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center shadow-2xl backdrop-blur-xl sm:p-12">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
                <CheckCircle2 size={40} />
              </div>

              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                Report received
              </p>

              <h1 className="mt-3 text-3xl font-bold tracking-tight text-white">
                Thank you for reporting
              </h1>

              <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-400">
                Your report has been successfully submitted. Our team will
                review the listing and take appropriate action if necessary.
              </p>

              <div className="mt-7 rounded-2xl border border-white/5 bg-black/20 p-4 text-left">
                <div className="flex items-start gap-3">
                  <ShieldAlert
                    size={18}
                    className="mt-0.5 shrink-0 text-slate-400"
                  />

                  <p className="text-xs leading-5 text-slate-500">
                    Reports help us keep the Adora India marketplace trustworthy
                    and safe for everyone.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate(`/ads/${id}`)}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
              >
                Back to listing
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <SEO
        title="Report Listing"
        description="Report a listing that may violate Adora India guidelines."
        noIndex
      />

      <main className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-slate-950 px-4 py-8 sm:py-12">
        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-red-500/[0.07] blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-purple-500/[0.05] blur-3xl" />

        <div className="relative mx-auto max-w-3xl">
          <button
            type="button"
            onClick={() => navigate(`/ads/${id}`)}
            className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to listing
          </button>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] shadow-2xl backdrop-blur-xl">
            <div className="border-b border-white/[0.07] px-5 py-6 sm:px-8 sm:py-7">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-500/10 text-red-400 ring-1 ring-red-500/10">
                  <ShieldAlert size={23} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-400">
                    Safety & moderation
                  </p>

                  <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Report this listing
                  </h1>

                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                    Tell us what looks wrong. Your report helps our moderation
                    team review the listing.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-b border-white/[0.07] bg-black/10 px-5 py-5 sm:px-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Listing you're reporting
              </p>

              <div className="flex gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3">
                {ad.images?.[0]?.url ? (
                  <img
                    src={ad.images[0].url}
                    alt=""
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-slate-500">
                    <FileWarning size={22} />
                  </div>
                )}

                <div className="min-w-0 py-1">
                  <h2 className="line-clamp-2 text-sm font-semibold leading-5 text-white">
                    {ad.title}
                  </h2>

                  {ad.location?.city && (
                    <p className="mt-2 text-xs text-slate-500">
                      {ad.location.city}
                      {ad.location.state ? `, ${ad.location.state}` : ""}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="px-5 py-6 sm:px-8 sm:py-8">
              {error && (
                <div className="mb-6 flex items-start gap-3 rounded-2xl border border-red-500/20 bg-red-500/[0.08] p-4">
                  <AlertCircle
                    size={18}
                    className="mt-0.5 shrink-0 text-red-400"
                  />

                  <p className="text-sm leading-5 text-red-300">{error}</p>
                </div>
              )}

              <div>
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-white">
                    What's wrong with this listing?
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Select the reason that best describes the issue.
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {REPORT_REASONS.map((item) => {
                    const selected = reason === item.value;

                    return (
                      <button
                        key={item.value}
                        type="button"
                        disabled={submitting}
                        onClick={() => {
                          setReason(item.value);
                          setError("");
                        }}
                        className={`group relative rounded-2xl border p-4 text-left transition ${
                          selected
                            ? "border-red-400/40 bg-red-500/[0.08] ring-1 ring-red-400/20"
                            : "border-white/[0.07] bg-white/[0.025] hover:border-white/[0.15] hover:bg-white/[0.045]"
                        } disabled:cursor-not-allowed disabled:opacity-60`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition ${
                              selected
                                ? "border-red-400 bg-red-400"
                                : "border-slate-600 group-hover:border-slate-400"
                            }`}
                          >
                            {selected && (
                              <span className="h-1.5 w-1.5 rounded-full bg-white" />
                            )}
                          </span>

                          <div className="min-w-0">
                            <p
                              className={`text-sm font-medium ${
                                selected ? "text-white" : "text-slate-200"
                              }`}
                            >
                              {item.title}
                            </p>

                            <p className="mt-1 text-xs leading-5 text-slate-500">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7">
                <div className="mb-3 flex items-end justify-between gap-3">
                  <div>
                    <label
                      htmlFor="description"
                      className="text-sm font-semibold text-white"
                    >
                      Additional details
                    </label>

                    <p className="mt-1 text-xs text-slate-500">
                      Optional, but useful for our review.
                    </p>
                  </div>

                  <span className="shrink-0 text-xs text-slate-600">
                    {description.length}/1000
                  </span>
                </div>

                <textarea
                  id="description"
                  value={description}
                  onChange={(event) => {
                    if (event.target.value.length <= 1000) {
                      setDescription(event.target.value);
                    }

                    setError("");
                  }}
                  disabled={submitting}
                  rows={5}
                  placeholder="Describe the issue you noticed..."
                  className="w-full resize-none rounded-2xl border border-white/[0.08] bg-black/20 px-4 py-3.5 text-sm leading-6 text-white outline-none placeholder:text-slate-600 transition focus:border-white/20 focus:bg-black/30 disabled:cursor-not-allowed disabled:opacity-60"
                />
              </div>

              <div className="mt-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                <div className="flex items-start gap-3">
                  <ShieldAlert
                    size={17}
                    className="mt-0.5 shrink-0 text-slate-500"
                  />

                  <p className="text-xs leading-5 text-slate-500">
                    Please submit reports only for genuine concerns. False or
                    abusive reports may be disregarded.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => navigate(`/ads/${id}`)}
                  className="rounded-xl border border-white/[0.08] px-5 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/[0.04] hover:text-white disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/10 transition hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <ShieldAlert size={17} />
                      Submit report
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          <p className="mt-5 text-center text-xs text-slate-600">
            Reports are reviewed by the Adora India moderation team.
          </p>
        </div>
      </main>
    </>
  );
};

export default ReportAd;
