import { useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  ShieldCheck,
  Sparkles,
  XCircle,
} from "lucide-react";

import { Link, useNavigate, useSearchParams } from "react-router-dom";

import { resetPassword } from "../services/auth.service";

import Footer from "../components/Footer";

const ADORA_LOGO =
  "https://res.cloudinary.com/dwpbdfr62/image/upload/v1787896666/Adora.png";

const ResetPassword = () => {
  const [searchParams] = useSearchParams();

  const navigate = useNavigate();

  const token = searchParams.get("token");

  const [newPassword, setNewPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!token) {
      setError("Invalid or missing reset token.");
      return;
    }

    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await resetPassword({
        token,
        newPassword,
      });

      setSuccess(response.data?.message || "Password reset successfully.");

      setTimeout(() => {
        navigate("/login");
      }, 1800);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to reset password. The link may be invalid or expired.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#08080b] text-white">
      <main className="relative flex min-h-[calc(100vh-1px)] items-center overflow-hidden px-4 py-10 sm:px-6 lg:px-8">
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

            <h1 className="mt-6 text-5xl font-black leading-[1.05] tracking-tight xl:text-6xl">
              Choose a new
              <span className="block bg-gradient-to-r from-violet-300 via-white to-indigo-300 bg-clip-text text-transparent">
                secure password.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-zinc-400">
              Create a new password for your Adora account and get back to your
              marketplace activity.
            </p>

            <div className="mt-10 space-y-4">
              <div className="flex items-center gap-3 text-sm text-zinc-300">
                <CheckCircle2 size={18} className="text-violet-400" />
                Use at least 8 characters
              </div>

              <div className="flex items-center gap-3 text-sm text-zinc-300">
                <CheckCircle2 size={18} className="text-violet-400" />
                Choose a password you haven't used before
              </div>

              <div className="flex items-center gap-3 text-sm text-zinc-300">
                <CheckCircle2 size={18} className="text-violet-400" />
                Your reset link is time-limited
              </div>
            </div>

            <div className="mt-12 flex items-center gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500">
              <ShieldCheck size={17} className="text-emerald-400" />

              <span>Your password is securely processed by Adora.</span>
            </div>
          </section>

          {/* Right */}
          <section className="w-full">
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
                    <KeyRound size={22} />
                  </div>

                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
                    New password
                  </p>

                  <h1 className="text-3xl font-bold tracking-tight">
                    Reset password
                  </h1>

                  <p className="mt-2 text-sm leading-6 text-zinc-500">
                    Choose a new password for your account.
                  </p>
                </div>

                {!token && (
                  <div className="mb-5 flex gap-3 rounded-2xl border border-red-500/20 bg-red-500/10 p-4">
                    <XCircle
                      size={19}
                      className="mt-0.5 shrink-0 text-red-400"
                    />

                    <p className="text-sm text-red-300">
                      This password reset link is invalid or missing.
                    </p>
                  </div>
                )}

                {error && token && (
                  <div className="mb-5 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm leading-5 text-red-300">
                    {error}
                  </div>
                )}

                {success && (
                  <div className="mb-5 flex gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4">
                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-emerald-400"
                    />

                    <p className="text-sm leading-5 text-emerald-300">
                      {success}
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* New password */}
                  <div>
                    <label
                      htmlFor="newPassword"
                      className="mb-2 block text-sm font-medium text-zinc-300"
                    >
                      New password
                    </label>

                    <div className="group flex items-center rounded-2xl border border-white/10 bg-black/20 px-4 transition focus-within:border-violet-400/50 focus-within:bg-white/[0.03] focus-within:ring-4 focus-within:ring-violet-500/5">
                      <Lock
                        size={18}
                        className="shrink-0 text-zinc-500 transition group-focus-within:text-violet-400"
                      />

                      <input
                        id="newPassword"
                        type={showPassword ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Create a new password"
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
                  </div>

                  {/* Confirm password */}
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
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Repeat your new password"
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

                  <button
                    type="submit"
                    disabled={loading || !token}
                    className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-3.5 text-sm font-bold text-black transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {loading ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/20 border-t-black" />
                        Resetting password...
                      </>
                    ) : (
                      <>
                        Reset password
                        <ArrowRight
                          size={17}
                          className="transition-transform group-hover:translate-x-0.5"
                        />
                      </>
                    )}
                  </button>
                </form>

                <p className="mt-7 text-center text-sm text-zinc-500">
                  Remember your password?{" "}
                  <Link
                    to="/login"
                    className="font-semibold text-white hover:text-violet-300"
                  >
                    Sign in
                  </Link>
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ResetPassword;
