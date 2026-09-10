import { Search, Plus, User, Menu, X } from "lucide-react";
import { useState } from "react";

function App() {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <div className="min-h-screen bg-[#0b0b0f] text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0b0f]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-lg font-black text-black">
              A
            </div>

            <span className="text-xl font-bold tracking-tight">Adora</span>
          </div>

          {/* Desktop Search */}
          <div className="hidden w-full max-w-md md:block">
            <div className="flex items-center rounded-xl border border-white/10 bg-white/[0.05] px-3">
              <Search size={18} className="text-white/40" />

              <input
                type="text"
                placeholder="Search ads..."
                className="w-full bg-transparent px-3 py-2.5 text-sm outline-none placeholder:text-white/30"
              />
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <button className="rounded-xl px-4 py-2 text-sm text-white/70 transition hover:bg-white/5 hover:text-white">
              Login
            </button>

            <button className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-white/90">
              <Plus size={17} />
              Post Ad
            </button>

            <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
              <User size={18} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 md:hidden"
          >
            {mobileMenu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenu && (
          <div className="border-t border-white/10 px-4 py-4 md:hidden">
            <div className="mb-4 flex items-center rounded-xl border border-white/10 bg-white/[0.05] px-3">
              <Search size={18} className="text-white/40" />

              <input
                type="text"
                placeholder="Search ads..."
                className="w-full bg-transparent px-3 py-3 text-sm outline-none placeholder:text-white/30"
              />
            </div>

            <div className="flex flex-col gap-2">
              <button className="rounded-xl px-4 py-3 text-left text-sm text-white/70 hover:bg-white/5">
                Login
              </button>

              <button className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black">
                <Plus size={17} />
                Post Ad
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <main>
        <section className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pt-24">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60">
              Discover • Connect • Trade
            </div>

            <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-7xl">
              Find what
              <span className="block text-white/50">you're looking for.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-white/50 sm:text-lg">
              Discover products, services, jobs and opportunities from people
              around you.
            </p>
          </div>

          {/* Search */}
          <div className="mt-10 max-w-4xl">
            <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/[0.05] p-2 shadow-2xl shadow-black/20 sm:flex-row">
              <div className="flex flex-1 items-center px-3">
                <Search size={20} className="text-white/40" />

                <input
                  type="text"
                  placeholder="What are you looking for?"
                  className="w-full bg-transparent px-3 py-3 outline-none placeholder:text-white/30"
                />
              </div>

              <button className="rounded-xl bg-white px-6 py-3 font-semibold text-black transition hover:bg-white/90">
                Search
              </button>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="border-y border-white/10 bg-white/[0.02]">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="mb-7 flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/40">
                  Explore
                </p>

                <h2 className="mt-2 text-2xl font-bold">Browse Categories</h2>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {[
                "Services",
                "Jobs",
                "Products",
                "Vehicles",
                "Property",
                "Other",
              ].map((category) => (
                <button
                  key={category}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]"
                >
                  <div className="mb-8 h-10 w-10 rounded-xl bg-white/10" />

                  <p className="font-medium">{category}</p>

                  <p className="mt-1 text-xs text-white/40">Explore ads</p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/40">
              Marketplace
            </p>

            <h2 className="mt-2 text-2xl font-bold">Featured Ads</h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:-translate-y-1 hover:border-white/20"
              >
                <div className="aspect-[4/3] bg-white/10" />

                <div className="p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="rounded-md bg-white px-2 py-1 text-[10px] font-bold text-black">
                      TOP
                    </span>

                    <span className="text-xs text-white/40">Kolkata</span>
                  </div>

                  <h3 className="font-semibold">Sample Advertisement</h3>

                  <p className="mt-2 line-clamp-2 text-sm text-white/40">
                    Discover great products and services on Adora.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 Adora. All rights reserved.</p>

          <div className="flex gap-5">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Contact</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
