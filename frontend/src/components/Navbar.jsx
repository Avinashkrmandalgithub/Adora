import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  ChevronRight,
  Coins,
  LogOut,
  Menu,
  Plus,
  Search,
  User,
  X,
  Heart,
  MapPin,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import {
  mainCategories,
  secondaryCategories,
  indianLocations,
} from "../data/categoriesData.js";

import { slugify } from "../utils/slugify";

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [citiesOpen, setCitiesOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const [mobileCitiesOpen, setMobileCitiesOpen] = useState(false);

  const allCategories = [...mainCategories, ...secondaryCategories];

  const cities = [...new Set(Object.values(indianLocations).flat())].slice(
    0,
    12,
  );

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/login");
  };

  const closeDesktopDropdowns = () => {
    setCategoriesOpen(false);
    setCitiesOpen(false);
  };

  const closeMobileMenu = () => {
    setMenuOpen(false);
    setMobileCategoriesOpen(false);
    setMobileCitiesOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#09090b]/85 backdrop-blur-2xl">
      {/* Top accent line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/70 to-transparent" />

      {/* =========================================================
          MAIN NAVBAR
      ========================================================= */}

      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          onClick={closeDesktopDropdowns}
          className="group flex shrink-0 items-center gap-2.5 sm:gap-3"
        >
          <div className="relative">
            <div className="absolute -inset-2 rounded-2xl bg-violet-600/20 blur-xl transition duration-500 group-hover:bg-violet-500/35" />

            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.06] shadow-lg">
              <img
                src="https://res.cloudinary.com/dwpbdfr62/image/upload/v1787896666/Adora.png"
                alt="Adora"
                className="h-9 w-9 object-cover transition duration-500 group-hover:scale-105 sm:h-10 sm:w-10"
              />
            </div>

            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full border border-white/10 bg-[#111116] shadow-lg">
              <Heart
                size={10}
                fill="currentColor"
                className="animate-[heartbeat_1.5s_ease-in-out_infinite] text-violet-400"
              />
            </span>
          </div>

          <div className="leading-none">
            <span className="block text-lg font-black tracking-tight text-white sm:text-xl">
              Adora
            </span>

            <span className="mt-1 hidden text-[9px] font-medium uppercase tracking-[0.25em] text-zinc-500 sm:block">
              India
            </span>
          </div>
        </Link>

        {/* =========================================================
            DESKTOP NAVIGATION
        ========================================================= */}

        <nav className="hidden items-center gap-1 md:flex">
          {/* Browse */}
          <Link
            to="/ads"
            onClick={closeDesktopDropdowns}
            className="group flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-400 transition hover:bg-white/[0.06] hover:text-white"
          >
            <Search
              size={16}
              className="transition-transform group-hover:scale-110"
            />
            Browse
          </Link>

          {/* Categories */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setCategoriesOpen((prev) => !prev);
                setCitiesOpen(false);
              }}
              className={`flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                categoriesOpen
                  ? "bg-violet-500/10 text-violet-300"
                  : "text-zinc-400 hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              Categories
              <ChevronDown
                size={15}
                className={`transition-transform duration-200 ${
                  categoriesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {categoriesOpen && (
              <div className="absolute left-1/2 top-[calc(100%+12px)] w-[620px] -translate-x-1/2 overflow-hidden rounded-2xl border border-white/10 bg-[#111116]/95 p-4 shadow-2xl shadow-black/40 backdrop-blur-2xl">
                <div className="mb-3 flex items-center justify-between px-2">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-violet-400">
                      Explore
                    </p>

                    <p className="mt-1 text-sm font-semibold text-white">
                      Browse categories
                    </p>
                  </div>

                  <Link
                    to="/ads"
                    onClick={closeDesktopDropdowns}
                    className="text-xs font-medium text-zinc-500 transition hover:text-violet-300"
                  >
                    View all
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {allCategories.map((category) => {
                    const Icon = category.icon;

                    return (
                      <Link
                        key={category.name}
                        to={`/category/${slugify(category.name)}`}
                        onClick={closeDesktopDropdowns}
                        className="group flex items-center gap-3 rounded-xl border border-transparent px-3 py-3 transition hover:border-violet-400/15 hover:bg-violet-500/[0.08]"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-zinc-400 transition group-hover:bg-violet-500/10 group-hover:text-violet-300">
                          <Icon size={17} />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium text-zinc-300 transition group-hover:text-white">
                            {category.name}
                          </span>

                          {category.description && (
                            <span className="mt-0.5 block truncate text-[11px] text-zinc-600">
                              {category.description}
                            </span>
                          )}
                        </span>

                        <ChevronRight
                          size={14}
                          className="text-zinc-700 transition group-hover:translate-x-0.5 group-hover:text-violet-400"
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Cities */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setCitiesOpen((prev) => !prev);
                setCategoriesOpen(false);
              }}
              className={`flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                citiesOpen
                  ? "bg-violet-500/10 text-violet-300"
                  : "text-zinc-400 hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              <MapPin size={15} />
              Cities
              <ChevronDown
                size={15}
                className={`transition-transform duration-200 ${
                  citiesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {citiesOpen && (
              <div className="absolute left-1/2 top-[calc(100%+12px)] w-[390px] -translate-x-1/2 overflow-hidden rounded-2xl border border-white/10 bg-[#111116]/95 p-4 shadow-2xl shadow-black/40 backdrop-blur-2xl">
                <div className="mb-3 px-2">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-violet-400">
                    Locations
                  </p>

                  <p className="mt-1 text-sm font-semibold text-white">
                    Popular cities
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {cities.map((city) => (
                    <Link
                      key={city}
                      to={`/ads?city=${encodeURIComponent(city)}`}
                      onClick={closeDesktopDropdowns}
                      className="group flex items-center justify-between rounded-xl border border-transparent px-3 py-2.5 text-sm text-zinc-400 transition hover:border-violet-400/15 hover:bg-violet-500/[0.08] hover:text-white"
                    >
                      {city}

                      <ChevronRight
                        size={14}
                        className="text-zinc-700 transition group-hover:text-violet-400"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {isAuthenticated ? (
            <>
              {/* My Ads */}
              <Link
                to="/my-ads"
                onClick={closeDesktopDropdowns}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-400 transition hover:bg-white/[0.06] hover:text-white"
              >
                My Ads
              </Link>

              {/* Credits */}
              <Link
                to="/credits"
                onClick={closeDesktopDropdowns}
                className="group flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-400 transition hover:bg-white/[0.06] hover:text-white"
              >
                <Coins
                  size={16}
                  className="transition-transform group-hover:rotate-12"
                />
                Credits
              </Link>

              {/* Profile */}
              <Link
                to="/profile"
                title={user?.name || "Profile"}
                aria-label="Profile"
                onClick={closeDesktopDropdowns}
                className="group ml-1 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-400 transition hover:border-violet-400/30 hover:bg-violet-500/10 hover:text-violet-300"
              >
                <User
                  size={18}
                  className="transition-transform group-hover:scale-110"
                />
              </Link>

              {/* Post Ad */}
              <Link
                to="/create-ad"
                onClick={closeDesktopDropdowns}
                className="group relative ml-2 flex items-center gap-2 overflow-hidden rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-black shadow-lg shadow-white/5 transition hover:-translate-y-0.5 hover:bg-zinc-100"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-violet-200/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                <Plus
                  size={17}
                  className="relative transition-transform duration-300 group-hover:rotate-90"
                />

                <span className="relative">Post Ad</span>
              </Link>

              {/* Logout */}
              <button
                type="button"
                onClick={handleLogout}
                className="ml-1 rounded-xl p-2.5 text-zinc-500 transition hover:bg-red-500/10 hover:text-red-400"
                title="Logout"
                aria-label="Logout"
              >
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              {/* Login */}
              <Link
                to="/login"
                onClick={closeDesktopDropdowns}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-400 transition hover:bg-white/[0.06] hover:text-white"
              >
                Login
              </Link>

              {/* Post Your Ad */}
              <Link
                to="/register"
                onClick={closeDesktopDropdowns}
                className="group relative ml-1 overflow-hidden rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-black shadow-lg shadow-white/5 transition hover:-translate-y-0.5 hover:bg-zinc-100"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-violet-200/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                <span className="relative">POST YOUR AD</span>
              </Link>
            </>
          )}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-400 transition hover:bg-white/[0.08] hover:text-white md:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* =========================================================
          MOBILE NAVIGATION
      ========================================================= */}

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#09090b]/98 px-4 py-4 backdrop-blur-2xl md:hidden">
          <div className="mx-auto max-w-7xl">
            {/* Browse */}
            <Link
              to="/ads"
              onClick={closeMobileMenu}
              className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium text-zinc-300 transition hover:bg-white/[0.06] hover:text-white"
            >
              <Search size={17} />
              Browse Ads
            </Link>

            {/* Mobile Categories */}
            <div className="mt-1">
              <button
                type="button"
                onClick={() => setMobileCategoriesOpen((prev) => !prev)}
                className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium text-zinc-300 transition hover:bg-white/[0.06] hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <Search size={17} />
                  Categories
                </span>

                <ChevronDown
                  size={17}
                  className={`transition-transform ${
                    mobileCategoriesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileCategoriesOpen && (
                <div className="mt-1 space-y-1 rounded-2xl border border-white/5 bg-white/[0.02] p-2">
                  {allCategories.map((category) => {
                    const Icon = category.icon;

                    return (
                      <Link
                        key={category.name}
                        to={`/category/${slugify(category.name)}`}
                        onClick={closeMobileMenu}
                        className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-zinc-400 transition hover:bg-violet-500/10 hover:text-violet-300"
                      >
                        <Icon size={16} />

                        <span>{category.name}</span>

                        <ChevronRight
                          size={14}
                          className="ml-auto text-zinc-700"
                        />
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Mobile Cities */}
            <div className="mt-1">
              <button
                type="button"
                onClick={() => setMobileCitiesOpen((prev) => !prev)}
                className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium text-zinc-300 transition hover:bg-white/[0.06] hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <MapPin size={17} />
                  Popular Cities
                </span>

                <ChevronDown
                  size={17}
                  className={`transition-transform ${
                    mobileCitiesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileCitiesOpen && (
                <div className="mt-1 grid grid-cols-2 gap-1 rounded-2xl border border-white/5 bg-white/[0.02] p-2">
                  {cities.map((city) => (
                    <Link
                      key={city}
                      to={`/ads?city=${encodeURIComponent(city)}`}
                      onClick={closeMobileMenu}
                      className="rounded-xl px-3 py-3 text-sm text-zinc-400 transition hover:bg-violet-500/10 hover:text-violet-300"
                    >
                      {city}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {isAuthenticated ? (
              <>
                <Link
                  to="/my-ads"
                  onClick={closeMobileMenu}
                  className="mt-1 block rounded-xl px-4 py-3.5 text-sm font-medium text-zinc-300 transition hover:bg-white/[0.06] hover:text-white"
                >
                  My Ads
                </Link>

                <Link
                  to="/credits"
                  onClick={closeMobileMenu}
                  className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium text-zinc-300 transition hover:bg-white/[0.06] hover:text-white"
                >
                  <Coins size={17} />
                  Credits
                </Link>

                <Link
                  to="/profile"
                  onClick={closeMobileMenu}
                  className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium text-zinc-300 transition hover:bg-white/[0.06] hover:text-white"
                >
                  <User size={17} />
                  Profile
                </Link>

                <Link
                  to="/create-ad"
                  onClick={closeMobileMenu}
                  className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3.5 text-sm font-bold text-black"
                >
                  <Plus size={17} />
                  Post Ad
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3.5 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={closeMobileMenu}
                  className="mt-1 block rounded-xl px-4 py-3.5 text-sm font-medium text-zinc-300 transition hover:bg-white/[0.06] hover:text-white"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={closeMobileMenu}
                  className="mt-2 block rounded-xl bg-white px-4 py-3.5 text-center text-sm font-bold text-black"
                >
                  POST YOUR AD
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
