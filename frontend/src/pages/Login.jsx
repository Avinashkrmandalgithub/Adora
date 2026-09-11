import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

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

import { useAuth } from "../context/AuthContext";

import Footer from "../components/Footer";

const ADORA_LOGO =
  "https://res.cloudinary.com/dwpbdfr62/image/upload/v1787896666/Adora.png";

const Login = () => {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const [turnstileToken, setTurnstileToken] = useState("");

  const [error, setError] = useState("");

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

    if (!turnstileToken) {
      setError("Please complete the security verification.");
      return;
    }

    setLoading(true);

    try {
      await login(form.email.trim(), form.password, turnstileToken);

      navigate("/");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Login failed. Please try again.",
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
                Everything you need,
                <span className="block bg-gradient-to-r from-violet-300 via-white to-indigo-300 bg-clip-text text-transparent">
                  all in one place.
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-7 text-zinc-400">
                Sign in to manage your listings, connect with people, and keep
                everything related to your Adora account in one place.
              </p>

              {/* Features */}
              <div className="mt-10 space-y-4">
                <div className="flex items-center gap-3 text-sm text-zinc-300">
                  <CheckCircle2 size={18} className="text-violet-400" />
                  Manage your listings easily
                </div>

                <div className="flex items-center gap-3 text-sm text-zinc-300">
                  <CheckCircle2 size={18} className="text-violet-400" />
                  Secure account authentication
                </div>

                <div className="flex items-center gap-3 text-sm text-zinc-300">
                  <CheckCircle2 size={18} className="text-violet-400" />
                  Access your account from anywhere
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

          {/* Login Section */}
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

            {/* Login Card */}
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#101014]/90 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8">
              {/* Card glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />

              <div className="relative">
                {/* Heading */}
                <div className="mb-8">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
                    Welcome back
                  </p>

                  <h2 className="text-3xl font-bold tracking-tight">
                    Sign in to Adora
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-zinc-500">
                    Enter your account details to continue.
                  </p>
                </div>

                {/* Error */}
                {error && (
                  <div className="mb-5 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm leading-5 text-red-300">
                    {error}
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
                    <div className="mb-2 flex items-center justify-between">
                      <label
                        htmlFor="password"
                        className="text-sm font-medium text-zinc-300"
                      >
                        Password
                      </label>

                      <Link
                        to="/forgot-password"
                        className="text-xs font-medium text-violet-400 transition hover:text-violet-300"
                      >
                        Forgot password?
                      </Link>
                    </div>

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
                        placeholder="Enter your password"
                        required
                        autoComplete="current-password"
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

                  {/* Login Button */}
                  <button
                    type="submit"
                    disabled={loading || !turnstileToken}
                    className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-3.5 text-sm font-bold text-black shadow-lg shadow-white/5 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {loading ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/20 border-t-black" />
                        Signing in...
                      </>
                    ) : (
                      <>
                        Sign in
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

                {/* Register */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-center">
                  <p className="text-sm text-zinc-500">
                    Don't have an account?
                  </p>

                  <Link
                    to="/register"
                    className="mt-1 inline-block text-sm font-semibold text-white transition hover:text-violet-300"
                  >
                    Create your Adora account
                  </Link>
                </div>

                {/* Terms */}
                <p className="mt-6 text-center text-[11px] leading-5 text-zinc-600">
                  By continuing, you agree to Adora's{" "}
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

export default Login;
