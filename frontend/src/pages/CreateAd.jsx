import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ImagePlus,
  MapPin,
  Plus,
  X,
  Loader2,
  ChevronDown,
} from "lucide-react";
import api from "../services/api";

const categories = [
  "Electronics",
  "Jobs",
  "Services",
  "Education",
  "Real Estate",
  "Vehicles",
  "Fashion",
  "Home & Living",
  "Sports",
  "Mobile Phones",
  "Computers",
  "Other",
];

const workTypes = [
  "Web Development",
  "Web Design",
  "Graphic Design",
  "Digital Marketing",
  "Content Writing",
  "Photography",
  "Video Editing",
  "Tutoring",
  "Repair Services",
  "Professional Services",
];

const SuggestionInput = ({
  label,
  value,
  onChange,
  suggestions = [],
  placeholder,
  disabled = false,
  loading = false,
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

  const selectSuggestion = (suggestion) => {
    onChange(suggestion);
    setOpen(false);
  };

  return (
    <div className="relative">
      <label className="mb-2 block text-sm font-medium text-zinc-300">
        {label}
      </label>

      <div className="relative">
        <input
          type="text"
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(e) => {
            onChange(e.target.value);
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
          className="w-full rounded-xl border border-white/10 bg-[#111114] px-4 py-3 pr-10 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-white/30 disabled:cursor-not-allowed disabled:opacity-40"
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
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => selectSuggestion(suggestion)}
              className="flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-white/5"
            >
              {/* Location icon only for location suggestions */}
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

const CreateAd = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    workType: "",
    country: "",
    state: "",
    city: "",
    whatsapp: "",
    telegram: "",
  });

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Location autocomplete
  const [locationSuggestions, setLocationSuggestions] = useState([]);
  const [locationLoading, setLocationLoading] = useState(false);

  // Search Indian locations
  useEffect(() => {
    const query = form.city.trim();

    if (query.length < 2) {
      setLocationSuggestions([]);
      setLocationLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setLocationLoading(true);

        const response = await api.get("/locations/search", {
          params: {
            q: query,
          },
        });

        setLocationSuggestions(response.data?.data || []);
      } catch (error) {
        console.error("Location search error:", error);
        setLocationSuggestions([]);
      } finally {
        setLocationLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [form.city]);

  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    setError("");
  };

  const handleLocationInput = (value) => {
    setForm((prev) => ({
      ...prev,
      city: value,
      state: "",
      country: "",
    }));

    setLocationSuggestions([]);
    setError("");
  };

  const handleLocationSelect = (location) => {
    setForm((prev) => ({
      ...prev,
      country: "India",
      state: location.state || "",
      city: location.city || "",
    }));

    setLocationSuggestions([]);
    setError("");
  };

  const handleImages = (event) => {
    const selectedFiles = Array.from(event.target.files || []);

    if (!selectedFiles.length) return;

    const remainingSlots = 5 - images.length;

    if (remainingSlots <= 0) {
      setError("Maximum 5 images are allowed.");
      return;
    }

    const filesToAdd = selectedFiles.slice(0, remainingSlots);

    const invalidFile = filesToAdd.find(
      (file) => !file.type.startsWith("image/"),
    );

    if (invalidFile) {
      setError("Only image files are allowed.");
      return;
    }

    const oversizedFile = filesToAdd.find(
      (file) => file.size > 5 * 1024 * 1024,
    );

    if (oversizedFile) {
      setError("Each image must be smaller than 5MB.");
      return;
    }

    setImages((prev) => [...prev, ...filesToAdd]);
    setError("");

    event.target.value = "";
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, imageIndex) => imageIndex !== index));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    if (!form.title.trim()) {
      setError("Title is required.");
      return;
    }

    if (!form.description.trim()) {
      setError("Description is required.");
      return;
    }

    if (!form.category) {
      setError("Please select a category.");
      return;
    }

    if (!form.country || !form.state || !form.city) {
      setError("Please select a valid Indian location from the suggestions.");
      return;
    }

    if (images.length === 0) {
      setError("Please upload at least one image.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("title", form.title.trim());
      formData.append("description", form.description.trim());
      formData.append("category", form.category);

      formData.append("location[country]", form.country);
      formData.append("location[state]", form.state);
      formData.append("location[city]", form.city);

      formData.append("contact[whatsapp]", form.whatsapp.trim());

      formData.append("contact[telegram]", form.telegram.trim());

      images.forEach((image) => {
        formData.append("images", image);
      });

      await api.post("/ads", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      navigate("/my-ads");
    } catch (error) {
      console.error("Create ad error:", error);

      setError(error.response?.data?.message || "Unable to create your ad.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <main className="mx-auto max-w-5xl px-6 py-10">
        {/* Header */}
        <div className="mb-8">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mb-6 flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-zinc-500 transition hover:bg-white/5 hover:text-white"
          >
            <ArrowLeft size={17} />
            Back
          </button>

          <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
            Create listing
          </p>

          <h2 className="mt-2 text-3xl font-bold">Post your advertisement</h2>

          <p className="mt-2 text-zinc-400">
            Add clear information so people can find and contact you.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* ================= BASIC INFORMATION ================= */}
          <section className="rounded-2xl border border-white/10 bg-[#111114] p-6">
            <h3 className="text-lg font-semibold">Basic information</h3>

            <div className="mt-6 space-y-5">
              {/* Title */}
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                  Title
                </label>

                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  placeholder="What are you offering?"
                  maxLength={120}
                  className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-white/30"
                />
              </div>

              {/* Description */}
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                  Description
                </label>

                <textarea
                  value={form.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  placeholder="Describe your advertisement..."
                  rows={6}
                  maxLength={5000}
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-white/30"
                />
              </div>

              {/* Category + Work Type */}
              <div className="grid gap-5 md:grid-cols-2">
                <SuggestionInput
                  label="Category"
                  value={form.category}
                  onChange={(value) => updateField("category", value)}
                  suggestions={categories}
                  placeholder="Search category..."
                />

                <SuggestionInput
                  label="Work Type"
                  value={form.workType}
                  onChange={(value) => updateField("workType", value)}
                  suggestions={workTypes}
                  placeholder="Search work type..."
                />
              </div>
            </div>
          </section>

          {/* ================= LOCATION ================= */}
          <section className="rounded-2xl border border-white/10 bg-[#111114] p-6">
            <div className="flex items-center gap-2">
              <MapPin size={19} />

              <h3 className="text-lg font-semibold">Location</h3>
            </div>

            <p className="mt-2 text-sm text-zinc-500">
              Search for your city or area in India.
            </p>

            <div className="mt-6">
              <SuggestionInput
                label="City / Area"
                value={form.city}
                onChange={handleLocationInput}
                suggestions={locationSuggestions}
                placeholder="Type at least 2 characters..."
                loading={locationLoading}
              />
            </div>

            {form.city && (
              <div className="mt-4 grid gap-5 md:grid-cols-3">
                {/* Country */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-300">
                    Country
                  </label>

                  <input
                    type="text"
                    value={form.country}
                    readOnly
                    placeholder="Select location"
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-zinc-400 outline-none"
                  />
                </div>

                {/* State */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-300">
                    State
                  </label>

                  <input
                    type="text"
                    value={form.state}
                    readOnly
                    placeholder="Select location"
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-zinc-400 outline-none"
                  />
                </div>

                {/* City */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-300">
                    Selected City
                  </label>

                  <input
                    type="text"
                    value={form.city}
                    readOnly
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-zinc-400 outline-none"
                  />
                </div>
              </div>
            )}

            {/* Selected location indicator */}
            {form.country && form.state && form.city && (
              <div className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3 text-sm text-emerald-400">
                <MapPin size={16} />

                <span>
                  {form.city}, {form.state}, {form.country}
                </span>
              </div>
            )}
          </section>

          {/* ================= CONTACT ================= */}
          <section className="rounded-2xl border border-white/10 bg-[#111114] p-6">
            <h3 className="text-lg font-semibold">Contact</h3>

            <p className="mt-2 text-sm text-zinc-500">
              Add at least one way for interested people to contact you.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {/* WhatsApp */}
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                  WhatsApp
                </label>

                <input
                  type="text"
                  value={form.whatsapp}
                  onChange={(e) => updateField("whatsapp", e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-white/30"
                />
              </div>

              {/* Telegram */}
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                  Telegram
                </label>

                <input
                  type="text"
                  value={form.telegram}
                  onChange={(e) => updateField("telegram", e.target.value)}
                  placeholder="@username"
                  className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-white/30"
                />
              </div>
            </div>
          </section>

          {/* ================= IMAGES ================= */}
          <section className="rounded-2xl border border-white/10 bg-[#111114] p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">Photos</h3>

                <p className="mt-1 text-sm text-zinc-500">
                  Add up to 5 images. Maximum 5MB each.
                </p>
              </div>

              <span className="text-sm text-zinc-500">{images.length}/5</span>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleImages}
              className="hidden"
            />

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
              {images.map((image, index) => (
                <div
                  key={`${image.name}-${index}`}
                  className="group relative aspect-square overflow-hidden rounded-xl border border-white/10 bg-black"
                >
                  <img
                    src={URL.createObjectURL(image)}
                    alt={`Preview ${index + 1}`}
                    className="h-full w-full object-cover"
                  />

                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white opacity-0 transition group-hover:opacity-100"
                  >
                    <X size={16} />
                  </button>

                  {index === 0 && (
                    <span className="absolute bottom-2 left-2 rounded-md bg-black/70 px-2 py-1 text-[10px] font-medium">
                      Main photo
                    </span>
                  )}
                </div>
              ))}

              {images.length < 5 && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex aspect-square flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-[#09090b] text-zinc-500 transition hover:border-white/30 hover:text-white"
                >
                  <ImagePlus size={24} />

                  <span className="mt-2 text-xs">Add photos</span>
                </button>
              )}
            </div>
          </section>

          {/* ================= ERROR ================= */}
          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          {/* ================= SUBMIT ================= */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="flex min-w-45 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Publishing...
                </>
              ) : (
                <>
                  <Plus size={18} />
                  Publish Ad
                </>
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default CreateAd;
