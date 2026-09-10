import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, ArrowRight, CheckCircle } from "lucide-react";
import api from "../services/api";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/auth/register", {
        email: form.email,
        password: form.password,
        turnstileToken: null,
      });

      setSuccess(
        response.data.message ||
          "Registration successful. Please verify your email.",
      );

      setForm({
        email: "",
        password: "",
        confirmPassword: "",
      });
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Registration failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0b0b0f] px-4 py-10 text-white">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-2xl font-black"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black">
              A
            </span>
            Adora
          </Link>

          <h1 className="mt-8 text-3xl font-bold">Create your account</h1>

          <p className="mt-2 text-sm text-white/40">
            Join Adora and start exploring
          </p>
        </div>

        {/* Card */}
        <div className="rounded-3xl border border-white/10 bg-white/4 p-6 shadow-2xl shadow-black/30 sm:p-8">
          {error && (
            <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-5 flex gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
              <CheckCircle size={18} className="mt-0.5 shrink-0" />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white/70">
                Email
              </label>

              <div className="flex items-center rounded-xl border border-white/10 bg-black/20 px-3 focus-within:border-white/30">
                <Mail size={18} className="text-white/30" />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="w-full bg-transparent px-3 py-3 text-sm outline-none placeholder:text-white/25"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white/70">
                Password
              </label>

              <div className="flex items-center rounded-xl border border-white/10 bg-black/20 px-3 focus-within:border-white/30">
                <Lock size={18} className="text-white/30" />

                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  required
                  className="w-full bg-transparent px-3 py-3 text-sm outline-none placeholder:text-white/25"
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white/70">
                Confirm Password
              </label>

              <div className="flex items-center rounded-xl border border-white/10 bg-black/20 px-3 focus-within:border-white/30">
                <Lock size={18} className="text-white/30" />

                <input
                  type="password"
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Repeat your password"
                  required
                  className="w-full bg-transparent px-3 py-3 text-sm outline-none placeholder:text-white/25"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3.5 text-sm font-bold text-black transition hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Creating account..." : "Create account"}

              {!loading && <ArrowRight size={17} />}
            </button>
          </form>

          <div className="my-6 h-px bg-white/10" />

          <p className="text-center text-sm text-white/40">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-white hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>

        <p className="mt-6 text-center text-xs leading-5 text-white/25">
          By creating an account, you agree to Adora's Terms & Privacy Policy.
        </p>
      </div>
    </div>
  );
};

export default Register;
