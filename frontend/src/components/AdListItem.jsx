import { Link } from "react-router-dom";
import {
  ChevronRight,
  Image as ImageIcon,
  MapPin,
  Phone,
  MessageSquare,
  Send,
} from "lucide-react";

const AdListItem = ({ ad, promotion }) => {
  const image = ad?.images?.[0]?.url;

  const location = [ad?.location?.city, ad?.location?.state]
    .filter(Boolean)
    .join(" / ");

  const postedDate = ad?.createdAt
    ? new Date(ad.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#121216] transition duration-300 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-950/20">
      {/* Promotion Badge (Positioned inside Top-Right Corner) */}
      {promotion && (
        <div className="absolute right-3 top-3 z-20 rounded-lg bg-violet-600 px-3 py-1 text-[10px] font-black tracking-wider text-white uppercase shadow-md">
          {promotion}
        </div>
      )}

      <div className="flex min-h-[220px] flex-col sm:flex-row">
        {/* Left Side: Image Banner */}
        <div className="relative h-52 w-full shrink-0 overflow-hidden sm:h-auto sm:w-[220px]">
          {image ? (
            <img
              src={image}
              alt={ad?.title || "Listing image"}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-white/5 text-white/30">
              <ImageIcon size={32} />
            </div>
          )}

          {/* Image Count Pill */}
          {ad?.images?.length > 0 && (
            <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-lg bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
              <ImageIcon size={13} />
              <span>{ad.images.length}</span>
            </div>
          )}
        </div>

        {/* Right Side: Details & Actions */}
        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            {/* Category */}
            {ad?.category && (
              <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-violet-400">
                {ad.category}
              </p>
            )}

            {/* Title */}
            <Link to={`/ads/${ad?._id}`}>
              <h2 className="mt-1 pr-16 text-lg font-bold leading-snug text-white transition duration-200 group-hover:text-violet-300">
                {ad?.title || "Untitled listing"}
              </h2>
            </Link>

            {/* Description */}
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-400">
              {ad?.description || "No description provided."}
            </p>

            {/* Meta Details */}
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500">
              {location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin size={13} />
                  <span>{location}</span>
                </span>
              )}
              {postedDate && <span>Posted {postedDate}</span>}
            </div>
          </div>

          {/* Bottom Toolbar & Action Floating Icons */}
          <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-4">
            <Link
              to={`/ads/${ad?._id}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-violet-400 hover:text-white"
            >
              View Listing <ChevronRight size={14} />
            </Link>

            {/* Quick Contact Buttons */}
            {ad?.contact?.phone && (
              <div className="flex items-center gap-2">
                <a
                  href={`tel:${ad.contact.phone}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-zinc-300 transition hover:bg-violet-600 hover:text-white"
                  title="Call"
                >
                  <Phone size={15} />
                </a>
                <a
                  href={`https://wa.me/${ad.contact.phone}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 transition hover:bg-emerald-500 hover:text-white"
                  title="WhatsApp"
                >
                  <MessageSquare size={15} />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default AdListItem;
