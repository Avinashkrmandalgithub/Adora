import { MapPin } from "lucide-react";

const AdHeader = ({ ad }) => {
  const location = [
    ad?.location?.city,
    ad?.location?.state,
    ad?.location?.country,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <header>
      {ad?.category && (
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-violet-400">
          {ad.category}
        </p>
      )}

      <h1 className="mt-2 text-3xl font-black leading-tight tracking-tight sm:text-4xl">
        {ad?.title || "Untitled listing"}
      </h1>

      {location && (
        <div className="mt-4 flex items-center gap-2 text-sm text-white/45">
          <MapPin size={16} />
          <span>{location}</span>
        </div>
      )}
    </header>
  );
};

export default AdHeader;
