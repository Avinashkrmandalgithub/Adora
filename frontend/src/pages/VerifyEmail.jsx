import { useEffect, useState } from "react";

import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  MailCheck,
  ShieldCheck,
  Sparkles,
  XCircle,
} from "lucide-react";

import { Link, useSearchParams } from "react-router-dom";

import { verifyEmail } from "../services/auth.service";

import Footer from "../components/Footer";

const ADORA_LOGO =
  "https://res.cloudinary.com/dwpbdfr62/image/upload/v1787896666/Adora.png";

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();

  const [status, setStatus] = useState("loading");

  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = searchParams.get("token");

    if (!token) {
      setStatus("error");
      setMessage("Invalid or missing verification token.");
      return;
    }

    const verify = async () => {
      try {
        const response = await verifyEmail(token);

        setStatus("success");

        setMessage(
          response.data?.message ||
            "Your email has been verified successfully.",
        );
      } catch (error) {
        setStatus("error");

        setMessage(
          error.response?.data?.message ||
            "This verification link is invalid or has expired.",
        );
      }
    };

    verify();
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-[#08080b] text-white">
      <main className="relative flex min-h-[calc(100vh-1px)] items-center justify-center overflow-hidden px-4 py-10 sm:px-6 lg:px-8">
        {/* Background */}
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />

        <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="relative w-full max-w-5xl">
          {/* Logo */}
          <div className="mb-10 text-center">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={ADORA_LOGO}
                alt="Adora"
                className="h-14 w-14 rounded-2xl object-cover shadow-xl shadow-violet-500/10"
              />

              <span className="text-2xl font-black tracking-tight">Adora</span>
            </Link>
          </div>

          {/* Card */}
          <div className="mx-auto max-w-lg">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#101014]/90 p-7 text-center shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-10">
              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />

              <div className="relative">
                {/* Loading */}
                {status === "loading" && (
                  <>
                    <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500/10">
                      <Loader2
                        size={30}
                        className="animate-spin text-violet-400"
                      />
                    </div>

                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
                      Account verification
                    </p>

                    <h1 className="text-3xl font-bold tracking-tight">
                      Verifying your email
                    </h1>

                    <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-zinc-500">
                      Please wait while we verify your email address.
                    </p>
                  </>
                )}

                {/* Success */}
                {status === "success" && (
                  <>
                    <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10">
                      <CheckCircle2 size={32} className="text-emerald-400" />
                    </div>

                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
                      <Sparkles size={13} />
                      Verification complete
                    </div>

                    <h1 className="text-3xl font-bold tracking-tight">
                      Email verified
                    </h1>

                    <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-zinc-500">
                      {message}
                    </p>

                    <Link
                      to="/login"
                      className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-sm font-bold text-black transition hover:bg-zinc-100"
                    >
                      Continue to login
                      <ArrowRight
                        size={17}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  </>
                )}

                {/* Error */}
                {status === "error" && (
                  <>
                    <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10">
                      <XCircle size={32} className="text-red-400" />
                    </div>

                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-red-400">
                      Verification failed
                    </p>

                    <h1 className="text-3xl font-bold tracking-tight">
                      Unable to verify email
                    </h1>

                    <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-zinc-500">
                      {message}
                    </p>

                    <div className="mt-8 grid gap-3 sm:grid-cols-2">
                      <Link
                        to="/login"
                        className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/4 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/8"
                      >
                        Back to login
                      </Link>

                      <Link
                        to="/"
                        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-sm font-bold text-black transition hover:bg-zinc-100"
                      >
                        Go home
                        <ArrowRight size={17} />
                      </Link>
                    </div>
                  </>
                )}

                {/* Security */}
                <div className="mt-8 flex items-center justify-center gap-2 border-t border-white/10 pt-6 text-[11px] text-zinc-600">
                  <ShieldCheck size={15} className="text-emerald-400" />
                  Secure Adora account verification
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default VerifyEmail;
