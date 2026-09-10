import { Globe, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#09090b] text-zinc-400">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-3 text-white">
              <img
                src="https://res.cloudinary.com/dwpbdfr62/image/upload/v1787896666/Adora.png"
                alt="Adora"
                className="h-10 w-10 rounded-xl object-cover"
              />

              <span className="text-xl font-black tracking-tight">Adora</span>
            </Link>

            <p className="mt-4 text-xs leading-relaxed text-zinc-500">
              Adora is a modern classified advertising platform connecting
              people with local listings and services across India.
            </p>

            <div className="mt-6 flex w-fit items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-medium text-zinc-400">
              <ShieldCheck size={14} className="text-emerald-400" />

              <span>RESTRICTED & VERIFIED MARKETPLACE</span>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-4 text-sm font-bold text-white">Legal</h4>

            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/terms" className="transition hover:text-white">
                  Terms & Conditions
                </Link>
              </li>

              <li>
                <Link to="/privacy" className="transition hover:text-white">
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link to="/cookies" className="transition hover:text-white">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="mb-4 text-sm font-bold text-white">Support</h4>

            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  Contact Us
                </Link>
              </li>

              <li>
                <Link to="/help" className="transition hover:text-white">
                  Help Center
                </Link>
              </li>

              <li>
                <Link to="/security" className="transition hover:text-white">
                  Security Guidelines
                </Link>
              </li>
            </ul>
          </div>

          {/* Post Ad */}
          <div>
            <h4 className="mb-4 text-sm font-bold text-white">
              Boost Visibility
            </h4>

            <Link
              to="/create-ad"
              className="block w-full rounded-xl bg-violet-600 px-4 py-3 text-center text-xs font-bold text-white shadow-lg shadow-violet-600/30 transition hover:bg-violet-500"
            >
              POST YOUR AD
            </Link>

            <div className="mt-4 flex items-center gap-2 text-xs text-zinc-500">
              <Globe size={14} />
              <span>Location: India</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col items-center justify-between border-t border-white/10 pt-8 text-xs text-zinc-600 sm:flex-row">
          <p>© 2026 Adora Platforms Ltd. All rights reserved.</p>

          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="mt-4 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-zinc-400 transition hover:text-white sm:mt-0"
          >
            Back To Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
