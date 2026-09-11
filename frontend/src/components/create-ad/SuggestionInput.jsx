import { useState } from "react";
import { ChevronDown, Loader2, MapPin } from "lucide-react";

const SuggestionInput = ({
  label,
  value,
  onChange,
  suggestions = [],
  placeholder,
  disabled = false,
  loading = false,
  required = false,
}) => {
  const [open, setOpen] = useState(false);

  const isLocationSuggestion =
    suggestions.length > 0 && typeof suggestions[0] === "object";

  const getSuggestionKey = (suggestion, index) => {
    if (typeof suggestion === "string") {
      return `${suggestion}-${index}`;
    }

    return suggestion.placeId || `${suggestion.displayName}-${index}`;
  };

  const getSuggestionTitle = (suggestion) => {
    if (typeof suggestion === "string") {
      return suggestion;
    }

    return suggestion.city || suggestion.displayName;
  };

  const getSuggestionSubtitle = (suggestion) => {
    if (typeof suggestion === "string") {
      return "";
    }

    return [suggestion.state, suggestion.country].filter(Boolean).join(", ");
  };

  const handleSelect = (suggestion) => {
    onChange(suggestion);
    setOpen(false);
  };

  return (
    <div className="relative">
      <label className="mb-2 block text-sm font-medium text-zinc-300">
        {label}
        {required && <span className="ml-1 text-red-400">*</span>}
      </label>

      <div className="relative">
        <input
          type="text"
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(event) => {
            onChange(event.target.value);
            setOpen(true);
          }}
          onFocus={() => {
            if (suggestions.length > 0) {
              setOpen(true);
            }
          }}
          onBlur={() => {
            setTimeout(() => setOpen(false), 150);
          }}
          className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 pr-10 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-white/30 disabled:cursor-not-allowed disabled:opacity-40"
        />

        {loading ? (
          <Loader2
            size={17}
            className="absolute right-3 top-1/2 -translate-y-1/2 animate-spin text-zinc-500"
          />
        ) : (
          <ChevronDown
            size={17}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600"
          />
        )}
      </div>

      {open && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-64 overflow-y-auto rounded-xl border border-white/10 bg-[#18181b] shadow-2xl">
          {suggestions.map((suggestion, index) => (
            <button
              key={getSuggestionKey(suggestion, index)}
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => handleSelect(suggestion)}
              className="flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-white/5"
            >
              {isLocationSuggestion ? (
                <MapPin size={16} className="mt-0.5 shrink-0 text-violet-400" />
              ) : (
                <span className="mt-0.5 w-4 shrink-0 text-violet-400">•</span>
              )}

              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-zinc-200">
                  {getSuggestionTitle(suggestion)}
                </p>

                {getSuggestionSubtitle(suggestion) && (
                  <p className="mt-0.5 truncate text-xs text-zinc-500">
                    {getSuggestionSubtitle(suggestion)}
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {open &&
        !loading &&
        value.trim().length >= 2 &&
        suggestions.length === 0 && (
          <div className="absolute left-0 right-0 top-full z-50 mt-2 rounded-xl border border-white/10 bg-[#18181b] px-4 py-3 text-sm text-zinc-500 shadow-2xl">
            No suggestions found
          </div>
        )}
    </div>
  );
};

export default SuggestionInput;
