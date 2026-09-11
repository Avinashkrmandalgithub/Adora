import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BadgeCheck,
  ChevronRight,
  Coins,
  FileText,
  LogOut,
  Mail,
  Plus,
  ShieldCheck,
  User,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import Footer from "../components/Footer";

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const email = user?.email || "Not available";
  const initial = email.charAt(0).toUpperCase() || "A";

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition hover:text-white"
        >
          <ArrowLeft size={17} />
          Back
        </button>

        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-400">
            Account
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            Your Profile
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500">
            Manage your account, ads, credits and security settings.
          </p>
        </div>

        <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#111114] shadow-2xl shadow-black/20">
          <div className="relative overflow-hidden border-b border-white/10 px-5 py-8 sm:px-8">
            <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-violet-600/10 blur-3xl" />

            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xl font-black text-white shadow-lg shadow-violet-500/20">
                  {initial}
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-bold">Adora Member</h2>

                    {user?.isEmailVerified && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-400">
                        <BadgeCheck size={12} />
                        Verified
                      </span>
                    )}
                  </div>

                  <p className="mt-1 max-w-[280px] truncate text-sm text-zinc-500 sm:max-w-none">
                    {email}
                  </p>
                </div>
              </div>

              <div className="flex w-fit items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-zinc-400">
                <ShieldCheck size={15} className="text-emerald-400" />
                Secure account
              </div>
            </div>
          </div>

          <div className="grid gap-px bg-white/10 sm:grid-cols-2">
            <div className="bg-[#111114] p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10">
                  <Coins size={19} className="text-violet-400" />
                </div>

                <button
                  onClick={() => navigate("/credits")}
                  className="text-xs font-semibold text-violet-400 transition hover:text-violet-300"
                >
                  Manage
                </button>
              </div>

              <p className="mt-5 text-xs font-medium uppercase tracking-wider text-zinc-500">
                Available Credits
              </p>

              <p className="mt-1 text-3xl font-black">{user?.credits ?? 0}</p>

              <p className="mt-1 text-xs text-zinc-600">
                Credits available for promotions
              </p>
            </div>

            <div className="bg-[#111114] p-6 sm:p-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10">
                <Mail size={19} className="text-blue-400" />
              </div>

              <p className="mt-5 text-xs font-medium uppercase tracking-wider text-zinc-500">
                Email Address
              </p>

              <p className="mt-1 truncate text-sm font-semibold text-zinc-200">
                {email}
              </p>

              <p className="mt-1 text-xs text-zinc-600">
                Your registered account email
              </p>
            </div>
          </div>

          <div className="border-t border-white/10 p-5 sm:p-8">
            <div className="mb-5">
              <h3 className="text-sm font-bold text-white">Quick Actions</h3>

              <p className="mt-1 text-xs text-zinc-600">
                Manage your Adora activity
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <button
                onClick={() => navigate("/my-ads")}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-left transition hover:border-white/20 hover:bg-white/[0.05]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10">
                  <FileText size={18} className="text-blue-400" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">My Ads</p>
                  <p className="mt-1 text-xs text-zinc-600">
                    Manage your listings
                  </p>
                </div>

                <ChevronRight
                  size={16}
                  className="text-zinc-600 transition group-hover:translate-x-0.5 group-hover:text-white"
                />
              </button>

              <button
                onClick={() => navigate("/create-ad")}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-left transition hover:border-white/20 hover:bg-white/[0.05]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10">
                  <Plus size={18} className="text-violet-400" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">Post an Ad</p>
                  <p className="mt-1 text-xs text-zinc-600">
                    Create a new listing
                  </p>
                </div>

                <ChevronRight
                  size={16}
                  className="text-zinc-600 transition group-hover:translate-x-0.5 group-hover:text-white"
                />
              </button>

              <button
                onClick={() => navigate("/credits")}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-left transition hover:border-white/20 hover:bg-white/[0.05]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10">
                  <Coins size={18} className="text-amber-400" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">Credits</p>
                  <p className="mt-1 text-xs text-zinc-600">
                    Buy or manage credits
                  </p>
                </div>

                <ChevronRight
                  size={16}
                  className="text-zinc-600 transition group-hover:translate-x-0.5 group-hover:text-white"
                />
              </button>
            </div>
          </div>

          <div className="border-t border-white/10 p-5 sm:p-8">
            <h3 className="text-sm font-bold text-white">
              Account Information
            </h3>

            <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
              <div className="flex items-center gap-4 border-b border-white/10 p-4">
                <User size={18} className="text-zinc-500" />

                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">Account Type</p>

                  <p className="mt-1 text-sm font-medium">Adora Member</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4">
                <ShieldCheck size={18} className="text-zinc-500" />

                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">Email Verification</p>

                  <p
                    className={`mt-1 text-sm font-medium ${
                      user?.isEmailVerified
                        ? "text-emerald-400"
                        : "text-amber-400"
                    }`}
                  >
                    {user?.isEmailVerified ? "Verified" : "Not verified"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 bg-red-500/[0.02] p-5 sm:p-8">
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/5 px-5 py-3 text-sm font-semibold text-red-400 transition hover:border-red-500/30 hover:bg-red-500/10"
            >
              <LogOut size={17} />
              Logout
            </button>
          </div>
        </section>

        <p className="mt-6 text-center text-xs text-zinc-700">
          Your account information is protected by Adora.
        </p>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;
