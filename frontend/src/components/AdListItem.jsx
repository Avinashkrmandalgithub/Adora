import {
  BriefcaseBusiness,
  Image as ImageIcon,
  MapPin,
  UserRound,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import AdContact from "./AdContact";

const AdListItem = ({ ad, promotion }) => {
  const navigate = useNavigate();

  const image = ad?.images?.[0]?.url;

  const location = [ad?.location?.city, ad?.location?.area, ad?.location?.state]
    .filter(Boolean)
    .join(" / ");

  const profileTags = [
    ad?.profile?.profileType,
    ad?.profile?.nationality,
    ad?.profile?.appearance,
    ad?.profile?.hair,
  ].filter(Boolean);

  const services = Array.isArray(ad?.services)
    ? ad.services.filter(Boolean)
    : [];

  const attentionTo = Array.isArray(ad?.attentionTo)
    ? ad.attentionTo.filter(Boolean)
    : [];

  const placeOfService = Array.isArray(ad?.placeOfService)
    ? ad.placeOfService.filter(Boolean)
    : [];

  const handleCardClick = () => {
    if (ad?._id) {
      navigate(`/ads/${ad._id}`);
    }
  };

  const handleCardKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleCardClick();
    }
  };

  return (
    <article
      role="link"
      tabIndex={0}
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#121216] transition duration-300 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-950/20 focus:outline-none focus:ring-2 focus:ring-violet-500/40"
    >
      {/* PROMOTION */}
      {promotion && (
        <div className="absolute right-3 top-3 z-30 rounded-lg bg-violet-600 px-3 py-1 text-[9px] font-black uppercase tracking-wider text-white shadow-lg shadow-violet-950/30 sm:text-[10px]">
          {promotion}
        </div>
      )}

      <div className="flex min-h-[205px] sm:min-h-[270px]">
        {/* IMAGE */}
        <div className="relative w-[42%] shrink-0 overflow-hidden sm:w-52 md:w-56 lg:w-60">
          {image ? (
            <img
              src={image}
              alt={ad?.title || "Adora listing"}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-white/5 text-white/30">
              <ImageIcon size={28} />
            </div>
          )}

          {/* IMAGE COUNT */}
          {ad?.images?.length > 0 && (
            <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-lg bg-black/70 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md sm:text-xs">
              <ImageIcon size={12} />
              <span>{ad.images.length}</span>
            </div>
          )}
        </div>

        {/* CONTENT */}
        <div className="flex min-w-0 flex-1 flex-col p-3.5 sm:p-5 md:p-6">
          {/* CATEGORY */}
          {ad?.category && (
            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-violet-400 sm:text-[10px]">
              {ad.category}
            </p>
          )}

          {/* TITLE */}
          <h2 className="mt-1 pr-10 text-sm font-bold leading-snug text-white transition group-hover:text-violet-300 sm:text-lg md:text-xl">
            {ad?.title || "Untitled listing"}
          </h2>

          {/* DESCRIPTION */}
          {ad?.description && (
            <p className="mt-2 line-clamp-3 text-[11px] leading-4.5 text-zinc-400 sm:text-xs sm:leading-5 md:line-clamp-4 md:text-sm md:leading-6">
              {ad.description}
            </p>
          )}

          {/* PRIMARY INFORMATION */}
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 md:mt-4 md:grid-cols-3 md:gap-x-4 md:gap-y-2">
            {ad?.age && (
              <div className="flex min-w-0 items-center gap-1.5 text-xs text-zinc-300">
                <UserRound size={14} className="shrink-0 text-violet-400" />

                <span className="truncate font-semibold">{ad.age} Years</span>
              </div>
            )}

            {location && (
              <div className="flex min-w-0 items-center gap-1.5 text-xs text-zinc-400 md:col-span-2">
                <MapPin size={14} className="shrink-0 text-violet-400" />

                <span className="truncate">{location}</span>
              </div>
            )}

            {ad?.workType && (
              <div className="flex min-w-0 items-center gap-1.5 text-xs text-zinc-400">
                <BriefcaseBusiness
                  size={14}
                  className="shrink-0 text-violet-400"
                />

                <span className="truncate">{ad.workType}</span>
              </div>
            )}
          </div>

          {/* PROFILE TAGS */}
          {profileTags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {profileTags.slice(0, 4).map((item, index) => (
                <span
                  key={`${item}-${index}`}
                  className="rounded-md border border-white/10 bg-white/[0.035] px-2.5 py-1 text-[10px] font-medium text-zinc-400"
                >
                  {item}
                </span>
              ))}
            </div>
          )}

          {/* SERVICES */}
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

          {/* AVAILABILITY */}
          {(attentionTo.length > 0 || placeOfService.length > 0) && (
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
                  <span className="font-semibold text-zinc-400">Place:</span>{" "}
                  {placeOfService.join(", ")}
                </span>
              )}
            </div>
          )}

          {/* CONTACTS */}
          <div
            className="mt-auto flex justify-end border-t border-white/5 pt-3 sm:pt-4"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => event.stopPropagation()}
          >
            <AdContact
              contact={ad?.contact}
              adTitle={ad?.title}
              variant="horizontal"
            />
          </div>
        </div>
      </div>
    </article>
  );
};

export default AdListItem;
