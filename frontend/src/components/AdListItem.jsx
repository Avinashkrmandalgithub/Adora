import { Image as ImageIcon, MapPin, UserRound } from "lucide-react";
import { Link } from "react-router-dom";

import AdContact from "./AdContact";

const getOptimizedImage = (url, width = 700) => {
  if (!url) return "";

  // Only apply Cloudinary transformations to Cloudinary URLs
  if (!url.includes("res.cloudinary.com")) {
    return url;
  }

  return url.replace(
    "/upload/",
    `/upload/f_auto,q_auto,w_${width}/`,
  );
};

const AdListItem = ({ ad, promotion, priority = false }) => {
  const image = getOptimizedImage(ad?.images?.[0]?.url, 700);

  const location = [
    ad?.location?.city,
    ad?.location?.area,
    ad?.location?.state,
  ]
    .filter(Boolean)
    .join(" / ");

  const services = Array.isArray(ad?.services)
    ? ad.services.filter(Boolean)
    : [];

  const attentionTo = Array.isArray(ad?.attentionTo)
    ? ad.attentionTo.filter(Boolean)
    : [];

  const placeOfService = Array.isArray(ad?.placeOfService)
    ? ad.placeOfService.filter(Boolean)
    : [];

  const adUrl = ad?._id ? `/ads/${ad._id}` : "/ads";

  return (
    <article
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#121216] transition duration-300 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-950/20"
    >
      {promotion && (
        <div className="absolute right-3 top-3 z-30 rounded-lg bg-violet-600 px-3 py-1 text-[9px] font-black uppercase tracking-wider text-white shadow-lg shadow-violet-950/30 sm:text-[10px]">
          {promotion}
        </div>
      )}

      {/*
        SEO/crawlable listing link.

        Keep contact actions outside this Link so phone/WhatsApp/etc.
        buttons remain independently clickable and we don't nest
        interactive elements inside an anchor.
      */}
      <Link
        to={adUrl}
        aria-label={
          ad?.title
            ? `View listing: ${ad.title}`
            : "View Adora listing"
        }
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/40 focus-visible:ring-inset"
      >
        <div className="flex min-h-[205px] sm:min-h-[270px]">
          {/* IMAGE */}
          <div className="relative w-[42%] shrink-0 overflow-hidden sm:w-52 md:w-56 lg:w-60">
            {image ? (
              <img
                src={image}
                alt={ad?.title || "Adora listing"}
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : "auto"}
                decoding="async"
                width="700"
                height="500"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-white/5 text-white/30">
                <ImageIcon size={28} />
              </div>
            )}

            {ad?.images?.length > 0 && (
              <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-lg bg-black/70 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md sm:text-xs">
                <ImageIcon size={12} />
                <span>{ad.images.length}</span>
              </div>
            )}
          </div>

          {/* CONTENT */}
          <div className="flex min-w-0 flex-1 flex-col p-3.5 sm:p-5 md:p-6">
            {ad?.category && (
              <p className="text-[9px] font-black uppercase tracking-[0.18em] text-violet-400 sm:text-[10px]">
                {ad.category}
              </p>
            )}

            <h2 className="mt-1 pr-10 text-sm font-bold leading-snug text-white transition group-hover:text-violet-300 sm:text-lg md:text-xl">
              {ad?.title || "Untitled listing"}
            </h2>

            {ad?.description && (
              <p className="mt-2 line-clamp-3 text-[11px] leading-4.5 text-zinc-400 sm:text-xs sm:leading-5 md:line-clamp-4 md:text-sm md:leading-6">
                {ad.description}
              </p>
            )}

            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 md:mt-4 md:grid-cols-3 md:gap-x-4 md:gap-y-2">
              {ad?.age && (
                <div className="flex min-w-0 items-center gap-1.5 text-xs text-zinc-300">
                  <UserRound
                    size={14}
                    className="shrink-0 text-violet-400"
                  />

                  <span className="truncate font-semibold">
                    {ad.age} Years
                  </span>
                </div>
              )}

              {location && (
                <div className="flex min-w-0 items-center gap-1.5 text-xs text-zinc-400 md:col-span-2">
                  <MapPin
                    size={14}
                    className="shrink-0 text-violet-400"
                  />

                  <span className="truncate">{location}</span>
                </div>
              )}
            </div>

            {services.length > 0 && (
              <div className="mt-3 hidden sm:block">
                <p className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-zinc-600">
                  Services
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {services.slice(0, 5).map((service, index) => (
                    <span
                      key={`${service}-${index}`}
                      className="rounded-md bg-violet-500/10 px-2.5 py-1 text-[10px] font-medium text-violet-300"
                    >
                      {service}
                    </span>
                  ))}

                  {services.length > 5 && (
                    <span className="rounded-md bg-white/[0.04] px-2.5 py-1 text-[10px] text-zinc-500">
                      +{services.length - 5} more
                    </span>
                  )}
                </div>
              </div>
            )}

            {(attentionTo.length > 0 ||
              placeOfService.length > 0) && (
              <div className="mt-3 hidden flex-wrap gap-x-5 gap-y-1.5 text-[11px] text-zinc-500 md:flex">
                {attentionTo.length > 0 && (
                  <span>
                    <span className="font-semibold text-zinc-400">
                      Available for:
                    </span>{" "}
                    {attentionTo.join(", ")}
                  </span>
                )}

                {placeOfService.length > 0 && (
                  <span>
                    <span className="font-semibold text-zinc-400">
                      Place:
                    </span>{" "}
                    {placeOfService.join(", ")}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </Link>

      {/* CONTACT ACTIONS — intentionally outside Link */}
      <div
        className="border-t border-white/5 px-3.5 pb-3.5 pt-3 sm:px-5 sm:pb-4 sm:pt-4 md:px-6"
      >
        <div className="flex justify-end">
          <AdContact
            contact={ad?.contact}
            adTitle={ad?.title}
            variant="horizontal"
          />
        </div>
      </div>
    </article>
  );
};

export default AdListItem;
