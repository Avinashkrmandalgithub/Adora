import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Home, Search, Sparkles } from "lucide-react";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <main className="relative isolate flex min-h-screen items-center overflow-hidden bg-[#070709] text-white">
      {/* Background image */}
      <div
        className="absolute inset-0 -z-30 bg-cover bg-position-[center_25%] sm:bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1604702593169-b4d788f3a46f?q=80&w=2000&auto=format&fit=crop')",
        }}
      />

      {/* Cinematic dark overlay */}
      <div className="absolute inset-0 -z-20 bg-linear-to-b from-[#070709]/55 via-[#070709]/70 to-[#070709]/98 sm:bg-linear-to-r sm:from-[#070709]/98 sm:via-[#070709]/80 sm:to-[#070709]/35" />

      {/* Soft violet atmosphere */}
      <div className="absolute left-[35%] top-1/2 -z-10 h-80 w-[320px] -translate-y-1/2 rounded-full bg-violet-600/20 blur-[130px] sm:h-120 sm:w-120 sm:blur-[160px]" />

      {/* Pink glow */}
      <div className="absolute -bottom-45 -right-25 -z-10 h-105 w-105 rounded-full bg-fuchsia-500/10 blur-[140px]" />

      {/* Main content */}
      <div className="mx-auto flex min-h-screen w-full max-w-7xl items-center px-5 py-20 sm:px-8 lg:px-12">
        <div className="w-full max-w-2xl">
          {/* Brand */}
          <div className="mb-7 flex items-center gap-2.5 sm:mb-9">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-black/30 shadow-lg backdrop-blur-xl">
              <Sparkles size={16} className="text-violet-300" />
            </div>

            <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-zinc-300 sm:text-xs">
              Adora India
            </span>
          </div>

          {/* 404 heading */}
          <div className="relative">
            <span className="select-none text-[clamp(9rem,27vw,18rem)] font-black leading-[0.7] -tracking-widest text-white/5.5">
              404
            </span>

            <div className="absolute inset-0 flex items-center">
              <h1 className="text-[3.25rem] font-black leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-8xl">
                Lost
                <span className="mt-1 block bg-linear-to-r from-violet-300 via-fuchsia-300 to-white bg-clip-text text-transparent">
                  your way?
                </span>
              </h1>
            </div>
          </div>

          {/* Description */}
          <p className="mt-8 max-w-md text-sm leading-7 text-zinc-300/80 sm:mt-9 sm:text-base">
            This page seems to have slipped away. The link may be outdated,
            broken, or simply doesn't exist anymore.
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-black/30 px-5 py-3.5 text-sm font-semibold text-zinc-300 shadow-lg backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-black/45 hover:text-white"
            >
              <ArrowLeft
                size={17}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              Go Back
            </button>

            <Link
              to="/"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-black shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-0.5 hover:bg-zinc-200"
            >
              <Home
                size={17}
                className="transition-transform duration-300 group-hover:scale-110"
              />
              Back Home
            </Link>

            <Link
              to="/ads"
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-violet-300/20 bg-violet-500/10 px-6 py-3.5 text-sm font-semibold text-violet-200 shadow-lg shadow-violet-950/20 backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-violet-300/40 hover:bg-violet-500/20"
            >
              <Search
                size={17}
                className="transition-transform duration-300 group-hover:scale-110"
              />
              Browse
            </Link>
          </div>

          {/* Status */}
          <div className="mt-10 flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_14px_rgba(167,139,250,0.9)]" />
            </span>

            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-zinc-500">
              Page not found
            </span>
          </div>
        </div>
      </div>

      {/* Bottom vignette */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-[#070709] to-transparent" />
    </main>
  );
};

export default NotFound;
