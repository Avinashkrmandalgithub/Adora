import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Loader2,
  MapPin,
  Plus,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import SuggestionInput from "../components/create-ad/SuggestionInput";
import ImageUploader from "../components/create-ad/ImageUploader";
import { createAd } from "../services/ad.service";
import { searchLocations } from "../services/location.service";
import Footer from "../components/Footer";

const categories = [
  "Call Girls",
  "Male Escort",
  "Massage",
  "Escort Services",
  "Transsexual",
  "Adult Meeting",
  "Other",
];

const serviceOptions = [
  "Massage",
  "Oral",
  "Full Service",
  "Role Play",
  "BDSM",
  "Dinner Date",
  "Companionship",
  "French Kissing",
  "Cuddling",
  "Striptease",
  "Other",
];

const attentionOptions = [
  "Men",
  "Women",
  "Couples",
  "Everyone",
  "Other",
];

const placeOfServiceOptions = [
  "Hotel",
  "Home",
  "Office",
  "Outcall",
  "Incall",
  "Other",
];

const initialForm = {
  title: "",
  description: "",
  age: "",
  category: "",
  country: "",
  state: "",
  city: "",
  area: "",
  phone: "",
  whatsapp: "",
  telegram: "",
  arattai: "",
  services: "",
  attentionTo: "",
  placeOfService: "",
};

const inputClass =
  "w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white outline-none transition focus:border-zinc-500 disabled:cursor-not-allowed disabled:opacity-50";

const labelClass = "mb-2 block text-sm font-medium text-zinc-300";

const sectionClass =
  "rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 sm:p-6";

const parseList = (value) => {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }

  if (typeof value !== "string") return [];

  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
};

const MultiSelectDropdown = ({
  label,
  value,
  options,
  open,
  onOpen,
  onToggle,
}) => {
  const selected = parseList(value);

  return (
    <div className="relative" data-multi-dropdown>
      <label className={labelClass}>{label}</label>

      <button
        type="button"
        onClick={onOpen}
        className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border bg-zinc-950 px-3 py-2.5 text-left text-sm outline-none transition-all duration-200 ${
          open
            ? "border-zinc-500 ring-2 ring-zinc-500/10"
            : "border-zinc-800 hover:border-zinc-600"
        }`}
      >
        <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
          {selected.length ? (
            selected.map((item) => (
              <span
                key={item}
                className="inline-flex max-w-full items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-1 text-xs text-zinc-200"
              >
                <span className="truncate">{item}</span>
                <span
                  role="button"
                  tabIndex={0}
                  onClick={(event) => {
                    event.stopPropagation();
                    onToggle(item);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      event.stopPropagation();
                      onToggle(item);
                    }
                  }}
                  className="flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-full text-zinc-400 transition hover:bg-zinc-700 hover:text-white"
                  aria-label={`Remove ${item}`}
                >
                  <X size={11} />
                </span>
              </span>
            ))
          ) : (
            <span className="px-1 text-zinc-500">Select {label}</span>
          )}
        </div>

        <ChevronDown
          size={17}
          className={`ml-2 shrink-0 text-zinc-400 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`absolute left-0 right-0 top-full z-50 mt-2 origin-top overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-2xl transition-all duration-200 ${
          open
            ? "pointer-events-auto max-h-72 translate-y-0 scale-100 opacity-100"
            : "pointer-events-none max-h-0 -translate-y-1 scale-[0.98] opacity-0"
        }`}
      >
        <div className="max-h-72 overflow-y-auto p-2">
          {options.map((option) => {
            const checked = selected.includes(option);

            return (
              <button
                key={option}
                type="button"
                onClick={() => onToggle(option)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                  checked
                    ? "bg-zinc-800 text-white"
                    : "text-zinc-300 hover:bg-zinc-900"
                }`}
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                    checked
                      ? "border-white bg-white"
                      : "border-zinc-600 bg-transparent"
                  }`}
                >
                  {checked && <Check size={11} className="text-black" />}
                </span>
                <span className="flex-1">{option}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const ContactInput = ({ label, name, value, onChange, placeholder }) => (
  <div>
    <label htmlFor={name} className={labelClass}>
      {label}
    </label>
    <input
      id={name}
      name={name}
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={inputClass}
    />
  </div>
);

const CreateAd = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [images, setImages] = useState([]);
  const [locationSuggestions, setLocationSuggestions] = useState([]);
  const [locationLoading, setLocationLoading] = useState(false);
  const [openMultiDropdown, setOpenMultiDropdown] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!event.target.closest("[data-multi-dropdown]")) {
        setOpenMultiDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  useEffect(() => {
    const query = typeof form.city === "string" ? form.city.trim() : "";

    if (query.length < 2) {
      setLocationSuggestions([]);
      setLocationLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setLocationLoading(true);
        const response = await searchLocations(query);
        setLocationSuggestions(
          Array.isArray(response.data?.data) ? response.data.data : [],
        );
      } catch (locationError) {
        console.error("Location search error:", locationError);
        setLocationSuggestions([]);
      } finally {
        setLocationLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [form.city]);

  const updateField = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setError("");
  };

  const toggleMultiValue = (field, value) => {
    setForm((previous) => {
      const current = parseList(previous[field]);
      const next = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];

      return { ...previous, [field]: next.join(", ") };
    });
    setError("");
  };

  const handleLocationInput = (value) => {
    if (typeof value === "object" && value !== null) {
      setForm((previous) => ({
        ...previous,
        country: value.country || "",
        state: value.state || "",
        city: value.city || "",
        area: value.area || "",
      }));
      setLocationSuggestions([]);
      setError("");
      return;
    }

    setForm((previous) => ({
      ...previous,
      city: value,
      state: "",
      country: "",
      area: "",
    }));
    setLocationSuggestions([]);
    setError("");
  };

  const handleImages = (event) => {
    const selectedFiles = Array.from(event.target.files || []);
    event.target.value = "";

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

    setImages((previous) => [...previous, ...filesToAdd]);
    setError("");
  };

  const removeImage = (index) => {
    setImages((previous) =>
      previous.filter((_, imageIndex) => imageIndex !== index),
    );
  };

  const validateForm = () => {
    if (!form.title.trim()) return "Title is required.";
    if (form.title.trim().length < 3) {
      return "Title must be at least 3 characters.";
    }
    if (!form.description.trim()) return "Description is required.";

    const age = Number(form.age);
    if (!form.age || !Number.isInteger(age) || age < 18 || age > 100) {
      return "Age must be between 18 and 100.";
    }

    if (!form.category) return "Please select a category.";

    if (!form.country || !form.state || !form.city) {
      return "Please select a valid location from the suggestions.";
    }

    if (!images.length) return "Please upload at least one image.";
    if (images.length > 5) return "Maximum 5 images are allowed.";

    const invalidImage = images.find(
      (image) =>
        !image.type.startsWith("image/") || image.size > 5 * 1024 * 1024,
    );

    if (invalidImage) {
      return "Each image must be an image file smaller than 5MB.";
    }

    const hasContact = [
      form.phone,
      form.whatsapp,
      form.telegram,
      form.arattai,
    ].some((value) => value.trim());

    if (!hasContact) return "Please add at least one contact method.";

    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const formData = new FormData();

      formData.append("title", form.title.trim());
      formData.append("description", form.description.trim());
      formData.append("age", String(Number(form.age)));
      formData.append("category", form.category);

      formData.append(
        "location",
        JSON.stringify({
          country: form.country,
          state: form.state,
          city: form.city,
          area: form.area.trim() || null,
        }),
      );

      formData.append(
        "services",
        JSON.stringify(parseList(form.services)),
      );
      formData.append(
        "attentionTo",
        JSON.stringify(parseList(form.attentionTo)),
      );
      formData.append(
        "placeOfService",
        JSON.stringify(parseList(form.placeOfService)),
      );

      formData.append(
        "contact",
        JSON.stringify({
          phone: form.phone.trim() || null,
          whatsapp: form.whatsapp.trim() || null,
          telegram: form.telegram.trim() || null,
          arattai: form.arattai.trim() || null,
        }),
      );

      images.forEach((image) => {
        formData.append("images", image, image.name);
      });

      await createAd(formData);
      navigate("/my-ads");
    } catch (submitError) {
      console.error("Create ad error:", submitError);
      setError(
        submitError?.response?.data?.message ||
          submitError?.message ||
          "Unable to create your advertisement.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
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
          <h1 className="mt-2 text-3xl font-bold">Post your advertisement</h1>
          <p className="mt-2 text-sm text-zinc-400">
            Add only the important information. Optional details can be added at the end.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <section className={sectionClass}>
            <h2 className="text-lg font-semibold">Basic Information</h2>

            <div className="mt-6 space-y-5">
              <div>
                <label className={labelClass}>
                  Title <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(event) => updateField("title", event.target.value)}
                  placeholder="What are you offering?"
                  maxLength={100}
                  className={inputClass}
                  disabled={loading}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Description <span className="text-red-400">*</span>
                </label>
                <textarea
                  value={form.description}
                  onChange={(event) =>
                    updateField("description", event.target.value)
                  }
                  placeholder="Describe your advertisement..."
                  rows={6}
                  maxLength={2000}
                  className={`${inputClass} resize-none`}
                  disabled={loading}
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    Age <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="number"
                    min="18"
                    max="100"
                    value={form.age}
                    onChange={(event) => updateField("age", event.target.value)}
                    placeholder="18+"
                    className={inputClass}
                    disabled={loading}
                  />
                </div>

                <SuggestionInput
                  label="Category"
                  required
                  value={form.category}
                  onChange={(value) => updateField("category", value)}
                  suggestions={categories}
                  placeholder="Select category..."
                />
              </div>
            </div>
          </section>

          <section className={sectionClass}>
            <div className="flex items-center gap-2">
              <MapPin size={19} />
              <h2 className="text-lg font-semibold">Location</h2>
            </div>

            <p className="mt-2 text-sm text-zinc-500">
              Search and select a location from the suggestions.
            </p>

            <div className="mt-6">
              <SuggestionInput
                label="Location"
                required
                value={form.city}
                onChange={handleLocationInput}
                suggestions={locationSuggestions}
                placeholder="Search city, area, state or country..."
                loading={locationLoading}
              />
            </div>

            {form.country && form.state && form.city && (
              <div className="mt-5 grid gap-5 md:grid-cols-3">
                <div>
                  <label className={labelClass}>Country</label>
                  <input value={form.country} readOnly className={`${inputClass} text-zinc-400`} />
                </div>
                <div>
                  <label className={labelClass}>State</label>
                  <input value={form.state} readOnly className={`${inputClass} text-zinc-400`} />
                </div>
                <div>
                  <label className={labelClass}>City</label>
                  <input value={form.city} readOnly className={`${inputClass} text-zinc-400`} />
                </div>
              </div>
            )}

            <div className="mt-5">
              <label className={labelClass}>
                Area <span className="text-zinc-600">(optional)</span>
              </label>
              <input
                type="text"
                value={form.area}
                onChange={(event) => updateField("area", event.target.value)}
                placeholder="Area / locality"
                className={inputClass}
                disabled={loading}
              />
            </div>
          </section>

          <section className={sectionClass}>
            <h2 className="text-lg font-semibold">Contact</h2>
            <p className="mt-2 text-sm text-zinc-500">
              At least one contact method is required.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <ContactInput
                label="Phone"
                name="phone"
                value={form.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                placeholder="+91 98765 43210"
              />
              <ContactInput
                label="WhatsApp"
                name="whatsapp"
                value={form.whatsapp}
                onChange={(event) => updateField("whatsapp", event.target.value)}
                placeholder="+91 98765 43210"
              />
              <ContactInput
                label="Telegram"
                name="telegram"
                value={form.telegram}
                onChange={(event) => updateField("telegram", event.target.value)}
                placeholder="@username"
              />
              <ContactInput
                label="Arattai"
                name="arattai"
                value={form.arattai}
                onChange={(event) => updateField("arattai", event.target.value)}
                placeholder="@username"
              />
            </div>
          </section>

          <ImageUploader
            images={images}
            onAdd={handleImages}
            onRemove={removeImage}
          />

          <section className={sectionClass}>
            <h2 className="text-lg font-semibold">Optional Listing Details</h2>
            <p className="mt-2 text-sm text-zinc-500">
              You can skip these fields and publish faster.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              <MultiSelectDropdown
                label="Services"
                value={form.services}
                options={serviceOptions}
                open={openMultiDropdown === "services"}
                onOpen={() =>
                  setOpenMultiDropdown(
                    openMultiDropdown === "services" ? null : "services",
                  )
                }
                onToggle={(value) => toggleMultiValue("services", value)}
              />

              <MultiSelectDropdown
                label="Attention To"
                value={form.attentionTo}
                options={attentionOptions}
                open={openMultiDropdown === "attentionTo"}
                onOpen={() =>
                  setOpenMultiDropdown(
                    openMultiDropdown === "attentionTo" ? null : "attentionTo",
                  )
                }
                onToggle={(value) => toggleMultiValue("attentionTo", value)}
              />

              <MultiSelectDropdown
                label="Place Of Service"
                value={form.placeOfService}
                options={placeOfServiceOptions}
                open={openMultiDropdown === "placeOfService"}
                onOpen={() =>
                  setOpenMultiDropdown(
                    openMultiDropdown === "placeOfService"
                      ? null
                      : "placeOfService",
                  )
                }
                onToggle={(value) => toggleMultiValue("placeOfService", value)}
              />
            </div>
          </section>

          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="flex min-w-48 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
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
      <Footer />
    </div>
  );
};

export default CreateAd;
