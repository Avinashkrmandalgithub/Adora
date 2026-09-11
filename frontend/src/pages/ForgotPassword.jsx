import { useState } from "react";

import { Link } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { Turnstile } from "@marsidev/react-turnstile";

import { forgotPassword } from "../services/auth.service";

import Footer from "../components/Footer";

const ADORA_LOGO =
  "https://res.cloudinary.com/dwpbdfr62/image/upload/v1787896666/Adora.png";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const [turnstileToken, setTurnstileToken] = useState("");

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");

  const [error, setError] = useState("");

  const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Email is required.");
      return;
    }

    if (!turnstileToken) {
      setError("Please complete the security verification.");
      return;
    }

    try {
      setLoading(true);

      const response = await forgotPassword({
        email: email.trim(),
        turnstileToken,
      });

      setMessage(
        response.data?.message ||
          "If an account exists with this email, a reset link has been sent.",
      );

      setTurnstileToken("");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to process your request. Please try again.",
      );

      setTurnstileToken("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#08080b] text-white">
      <main className="relative flex min-h-[calc(100vh-1px)] items-center overflow-hidden px-4 py-10 sm:px-6 lg:px-8">
        {/* Background glow */}
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />

        <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1fr_460px] lg:gap-20">
          {/* Left */}
          <section className="hidden lg:block">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={ADORA_LOGO}
                alt="Adora"
                className="h-14 w-14 rounded-2xl object-cover shadow-xl shadow-violet-500/10"
              />

              <span className="text-2xl font-black tracking-tight">Adora</span>
            </Link>

            <div className="mt-10 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-violet-200">
              <Sparkles size={14} />
              Account recovery
            </div>

            <h1 className="mt-6 text-5xl font-black leading-[1.05] tracking-tight xl:text-6xl">
              Get back into
              <span className="block bg-gradient-to-r from-violet-300 via-white to-indigo-300 bg-clip-text text-transparent">
                your Adora account.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-zinc-400">
              Forgot your password? No problem. We'll send you a secure link so
              you can create a new one.
            </p>

            <div className="mt-10 space-y-4">
              <div className="flex items-center gap-3 text-sm text-zinc-300">
                <CheckCircle2 size={18} className="text-violet-400" />
                Secure password recovery
              </div>

              <div className="flex items-center gap-3 text-sm text-zinc-300">
                <CheckCircle2 size={18} className="text-violet-400" />
                Time-limited reset link
              </div>

              <div className="flex items-center gap-3 text-sm text-zinc-300">
                <CheckCircle2 size={18} className="text-violet-400" />
                Your account stays protected
              </div>
            </div>

            <div className="mt-12 flex items-center gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500">
              <ShieldCheck size={17} className="text-emerald-400" />

              <span>Secure account recovery with Cloudflare verification</span>
            </div>
          </section>

          {/* Right */}
          <section className="w-full">
            {/* Mobile logo */}
            <div className="mb-8 text-center lg:hidden">
              <Link to="/" className="inline-flex items-center gap-3">
                <img
                  src={ADORA_LOGO}
                  alt="Adora"
                  className="h-12 w-12 rounded-2xl object-cover"
                />

                <span className="text-2xl font-black">Adora</span>
              </Link>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#101014]/90 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8">
              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />

              <div className="relative">
                <Link
                  to="/login"
                  className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-500 transition hover:text-white"
                >
                  <ArrowLeft size={16} />
                  Back to login
                </Link>

                <div className="mb-8">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400">
                    <LockKeyhole size={22} />
                  </div>

                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
                    Password recovery
                  </p>

                  <h1 className="text-3xl font-bold tracking-tight">
                    Forgot password?
                  </h1>

                  <p className="mt-2 text-sm leading-6 text-zinc-500">
                    Enter your email and we'll send you a secure password reset
                    link.
                  </p>
                </div>

                {error && (
                  <div className="mb-5 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm leading-5 text-red-300">
                    {error}
                  </div>
                )}

                {message && (
                  <div className="mb-5 flex gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4">
                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-emerald-400"
                    />

                    <p className="text-sm leading-5 text-emerald-300">
                      {message}
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-zinc-300"
                    >
                      Email address
                    </label>

                    <div className="group flex items-center rounded-2xl border border-white/10 bg-black/20 px-4 transition focus-within:border-violet-400/50 focus-within:bg-white/[0.03] focus-within:ring-4 focus-within:ring-violet-500/5">
                      <Mail
                        size={18}
                        className="shrink-0 text-zinc-500 transition group-focus-within:text-violet-400"
                      />

                      <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                        autoComplete="email"
                        className="w-full bg-transparent px-3 py-3.5 text-sm text-white outline-none placeholder:text-zinc-600"
                      />
                    </div>
                  </div>

                  {/* Turnstile */}
                  <div className="flex min-h-[65px] items-center justify-center overflow-hidden">
                    {turnstileSiteKey ? (
                      <Turnstile
                        siteKey={turnstileSiteKey}
                        onSuccess={(token) => {
                          setTurnstileToken(token);
                          setError("");
                        }}
                        onExpire={() => {
                          setTurnstileToken("");
                        }}
                        onError={() => {
                          setTurnstileToken("");

                          setError(
                            "Security verification failed. Please try again.",
                          );
                        }}
                        options={{
                          theme: "dark",
                          size: "flexible",
                        }}
                      />
                    ) : (
                      <p className="text-xs text-red-400">
                        Turnstile site key is not configured.
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={loading || !turnstileToken}
                    className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-3.5 text-sm font-bold text-black transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {loading ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/20 border-t-black" />
                        Sending reset link...
                      </>
                    ) : (
                      <>
                        Send reset link
                        <ArrowRight
                          size={17}
                          className="transition-transform group-hover:translate-x-0.5"
                        />
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-7 text-center text-sm text-zinc-500">
                  Remember your password?{" "}
                  <Link
                    to="/login"
                    className="font-semibold text-white hover:text-violet-300"
                  >
                    Sign in
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ForgotPassword;
