import { useState } from "react";

import { Link } from "react-router-dom";

import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { Turnstile } from "@marsidev/react-turnstile";

import { registerUser } from "../services/auth.service";

import Footer from "../components/Footer";

const ADORA_LOGO =
  "https://res.cloudinary.com/dwpbdfr62/image/upload/v1787896666/Adora.png";

const Register = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [turnstileToken, setTurnstileToken] = useState("");

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const [loading, setLoading] = useState(false);

  const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    if (error) {
      setError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!turnstileToken) {
      setError("Please complete the security verification.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await registerUser({
        email: form.email.trim(),
        password: form.password,
        turnstileToken,
      });

      setSuccess(
        response.data?.message ||
          "Account created successfully. Please check your email to verify your account.",
      );

      setForm({
        email: "",
        password: "",
        confirmPassword: "",
      });

      setTurnstileToken("");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Registration failed. Please try again.",
      );

      setTurnstileToken("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#08080b] text-white">
      {/* Main Auth Section */}
      <main className="relative flex min-h-[calc(100vh-1px)] items-center overflow-hidden px-4 py-10 sm:px-6 lg:px-8">
        {/* Background glow */}
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />

        <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1fr_460px] lg:gap-20">
          {/* Left Brand Section */}
          <section className="hidden lg:block">
            <div className="max-w-xl">
              {/* Brand */}
              <Link to="/" className="inline-flex items-center gap-3">
                <img
                  src={ADORA_LOGO}
                  alt="Adora"
                  className="h-14 w-14 rounded-2xl object-cover shadow-xl shadow-violet-500/10"
                />

                <span className="text-2xl font-black tracking-tight">
                  Adora
                </span>
              </Link>

              {/* Heading */}
              <h1 className="mt-6 text-5xl font-black leading-[1.05] tracking-tight xl:text-6xl">
                Create your account,
                <span className="block bg-gradient-to-r from-violet-300 via-white to-indigo-300 bg-clip-text text-transparent">
                  start exploring.
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-7 text-zinc-400">
                Create your Adora account to manage listings, discover
                opportunities, and keep your marketplace activity organized.
              </p>

              {/* Features */}
              <div className="mt-10 space-y-4">
                <div className="flex items-center gap-3 text-sm text-zinc-300">
                  <CheckCircle2 size={18} className="text-violet-400" />
                  Create and manage your listings
                </div>

                <div className="flex items-center gap-3 text-sm text-zinc-300">
                  <CheckCircle2 size={18} className="text-violet-400" />
                  Secure email verification
                </div>

                <div className="flex items-center gap-3 text-sm text-zinc-300">
                  <CheckCircle2 size={18} className="text-violet-400" />
                  One account for your Adora activity
                </div>
              </div>

              {/* Security */}
              <div className="mt-12 flex items-center gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500">
                <ShieldCheck size={17} className="text-emerald-400" />

                <span>
                  Protected with secure authentication and Cloudflare
                  verification
                </span>
              </div>
            </div>
          </section>

          {/* Register Section */}
          <section className="w-full">
            {/* Mobile Logo */}
            <div className="mb-8 text-center lg:hidden">
              <Link to="/" className="inline-flex items-center gap-3">
                <img
                  src={ADORA_LOGO}
                  alt="Adora"
                  className="h-12 w-12 rounded-2xl object-cover"
                />

                <span className="text-2xl font-black">Adora</span>
              </Link>

              <p className="mt-4 text-sm text-zinc-500">
                Your marketplace, your way.
              </p>
            </div>

            {/* Card */}
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#101014]/90 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8">
              {/* Card glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />

              <div className="relative">
                {/* Heading */}
                <div className="mb-8">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
                    Get started
                  </p>

                  <h2 className="text-3xl font-bold tracking-tight">
                    Create your account
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-zinc-500">
                    It only takes a moment to get started.
                  </p>
                </div>

                {/* Error */}
                {error && (
                  <div className="mb-5 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm leading-5 text-red-300">
                    {error}
                  </div>
                )}

                {/* Success */}
                {success && (
                  <div className="mb-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4">
                    <div className="flex gap-3">
                      <CheckCircle2
                        size={19}
                        className="mt-0.5 shrink-0 text-emerald-400"
                      />

                      <div>
                        <p className="text-sm font-semibold text-emerald-300">
                          Account created
                        </p>

                        <p className="mt-1 text-xs leading-5 text-emerald-200/70">
                          {success}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Email */}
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
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        required
                        autoComplete="email"
                        className="w-full bg-transparent px-3 py-3.5 text-sm text-white outline-none placeholder:text-zinc-600"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label
                      htmlFor="password"
                      className="mb-2 block text-sm font-medium text-zinc-300"
                    >
                      Password
                    </label>

                    <div className="group flex items-center rounded-2xl border border-white/10 bg-black/20 px-4 transition focus-within:border-violet-400/50 focus-within:bg-white/[0.03] focus-within:ring-4 focus-within:ring-violet-500/5">
                      <Lock
                        size={18}
                        className="shrink-0 text-zinc-500 transition group-focus-within:text-violet-400"
                      />

                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Create a password"
                        required
                        autoComplete="new-password"
                        className="w-full bg-transparent px-3 py-3.5 text-sm text-white outline-none placeholder:text-zinc-600"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        className="shrink-0 rounded-lg p-1.5 text-zinc-500 transition hover:text-white"
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>

                    <p className="mt-2 text-[11px] text-zinc-600">
                      Use at least 8 characters.
                    </p>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label
                      htmlFor="confirmPassword"
                      className="mb-2 block text-sm font-medium text-zinc-300"
                    >
                      Confirm password
                    </label>

                    <div className="group flex items-center rounded-2xl border border-white/10 bg-black/20 px-4 transition focus-within:border-violet-400/50 focus-within:bg-white/[0.03] focus-within:ring-4 focus-within:ring-violet-500/5">
                      <Lock
                        size={18}
                        className="shrink-0 text-zinc-500 transition group-focus-within:text-violet-400"
                      />

                      <input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        placeholder="Repeat your password"
                        required
                        autoComplete="new-password"
                        className="w-full bg-transparent px-3 py-3.5 text-sm text-white outline-none placeholder:text-zinc-600"
                      />

                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        aria-label={
                          showConfirmPassword
                            ? "Hide password"
                            : "Show password"
                        }
                        className="shrink-0 rounded-lg p-1.5 text-zinc-500 transition hover:text-white"
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Turnstile */}
                  <div className="flex min-h-[65px] items-center justify-center overflow-hidden rounded-xl">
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

                  {/* Create Account */}
                  <button
                    type="submit"
                    disabled={loading || !turnstileToken}
                    className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-3.5 text-sm font-bold text-black shadow-lg shadow-white/5 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {loading ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/20 border-t-black" />
                        Creating account...
                      </>
                    ) : (
                      <>
                        Create account
                        <ArrowRight
                          size={17}
                          className="transition-transform group-hover:translate-x-0.5"
                        />
                      </>
                    )}
                  </button>
                </form>

                {/* Divider */}
                <div className="my-7 flex items-center gap-4">
                  <div className="h-px flex-1 bg-white/10" />

                  <span className="text-[11px] text-zinc-600">OR</span>

                  <div className="h-px flex-1 bg-white/10" />
                </div>

                {/* Login */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-center">
                  <p className="text-sm text-zinc-500">
                    Already have an account?
                  </p>

                  <Link
                    to="/login"
                    className="mt-1 inline-block text-sm font-semibold text-white transition hover:text-violet-300"
                  >
                    Sign in to Adora
                  </Link>
                </div>

                {/* Terms */}
                <p className="mt-6 text-center text-[11px] leading-5 text-zinc-600">
                  By creating an account, you agree to Adora's{" "}
                  <Link to="/terms" className="text-zinc-400 hover:text-white">
                    Terms & Conditions
                  </Link>{" "}
                  and{" "}
                  <Link
                    to="/privacy"
                    className="text-zinc-400 hover:text-white"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Register;
