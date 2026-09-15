import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ImagePlus,
  Loader2,
  MapPin,
  Save,
  X,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import { getAdById, updateAd } from "../services/ad.service";
import { searchLocations } from "../services/location.service";
import SuggestionInput from "../components/create-ad/SuggestionInput";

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
  services: "",
  attentionTo: "",
  placeOfService: "",
  phone: "",
  whatsapp: "",
  telegram: "",
  arattai: "",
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

  const trimmed = value.trim();
  if (!trimmed) return [];

  if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item).trim()).filter(Boolean);
      }
    } catch {
      // Fall back to comma-separated values.
    }
  }

  return trimmed
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
};

const listToString = (value) => parseList(value).join(", ");

const getMultiOptions = (options, value) => [
  ...new Set([...parseList(value), ...options]),
];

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

const ContactInput = ({ label, name, value, onChange, disabled, placeholder }) => (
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
      disabled={disabled}
    />
  </div>
);

const EditAd = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState(initialForm);
  const [existingImages, setExistingImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [locationSuggestions, setLocationSuggestions] = useState([]);
  const [locationLoading, setLocationLoading] = useState(false);
  const [openMultiDropdown, setOpenMultiDropdown] = useState(null);

  const totalImages = existingImages.length + newImages.length;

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
    const urls = newImages.map((image) => URL.createObjectURL(image));
    setPreviewUrls(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [newImages]);

  useEffect(() => {
    const loadAd = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAdById(id);
        const ad = response?.data?.data || response?.data?.ad || response?.data;

        if (!ad) throw new Error("Advertisement not found.");

        const location = ad.location || {};
        const contact = ad.contact || {};

        setForm({
          title: ad.title || "",
          description: ad.description || "",
          age: ad.age ?? "",
          category: ad.category || "",
          country: location.country || "",
          state: location.state || "",
          city: location.city || "",
          area: location.area || "",
          services: listToString(ad.services),
          attentionTo: listToString(ad.attentionTo),
          placeOfService: listToString(ad.placeOfService),
          phone: contact.phone ?? ad.phone ?? "",
          whatsapp: contact.whatsapp ?? ad.whatsapp ?? "",
          telegram: contact.telegram ?? ad.telegram ?? "",
          arattai: contact.arattai ?? ad.arattai ?? "",
        });

        setExistingImages(Array.isArray(ad.images) ? ad.images : []);
      } catch (loadError) {
        console.error("Load ad error:", loadError);
        setError(
          loadError?.response?.data?.message ||
            loadError?.message ||
            "Failed to load advertisement.",
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) loadAd();
  }, [id]);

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

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setError("");
    setSuccess("");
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
    setSuccess("");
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

  const handleNewImages = (event) => {
    const files = Array.from(event.target.files || []);
    event.target.value = "";

    if (!files.length) return;

    const remainingSlots = 5 - totalImages;

    if (remainingSlots <= 0) {
      setError("Maximum 5 images are allowed.");
      return;
    }

    const filesToAdd = files.slice(0, remainingSlots);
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

    setNewImages((previous) => [...previous, ...filesToAdd]);
    setError("");
  };

  const removeExistingImage = (index) => {
    setExistingImages((previous) =>
      previous.filter((_, imageIndex) => imageIndex !== index),
    );
    setError("");
  };

  const removeNewImage = (index) => {
    setNewImages((previous) =>
      previous.filter((_, imageIndex) => imageIndex !== index),
    );
    setError("");
  };

  const validateForm = () => {
    if (!form.title.trim()) return "Title is required.";
    if (!form.description.trim()) return "Description is required.";

    const age = Number(form.age);
    if (!form.age || !Number.isInteger(age) || age < 18 || age > 100) {
      return "Age must be between 18 and 100.";
    }

    if (!form.category) return "Category is required.";

    if (!form.country || !form.state || !form.city) {
      return "Please select a valid location from the suggestions.";
    }

    if (!totalImages) return "At least one image is required.";
    if (totalImages > 5) return "Maximum 5 images are allowed.";

    const invalidNewImage = newImages.find(
      (image) =>
        !image.type.startsWith("image/") || image.size > 5 * 1024 * 1024,
    );

    if (invalidNewImage) {
      return "Each new image must be an image file smaller than 5MB.";
    }

    const hasContact = [
      form.phone,
      form.whatsapp,
      form.telegram,
      form.arattai,
    ].some((value) => value.trim());

    if (!hasContact) return "At least one contact method is required.";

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
      setSaving(true);
      setError("");
      setSuccess("");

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

      formData.append("services", JSON.stringify(parseList(form.services)));
      formData.append(
        "attentionTo",
        JSON.stringify(parseList(form.attentionTo)),
      );
      formData.append(
        "placeOfService",
        JSON.stringify(parseList(form.placeOfService)),
      );

      const contact = {
        phone: form.phone.trim() || null,
        whatsapp: form.whatsapp.trim() || null,
        telegram: form.telegram.trim() || null,
        arattai: form.arattai.trim() || null,
      };

      formData.append("contact", JSON.stringify(contact));

      // Keep these legacy keys too; older controllers may still read them.
      formData.append("phone", form.phone.trim());
      formData.append("whatsapp", form.whatsapp.trim());
      formData.append("telegram", form.telegram.trim());
      formData.append("arattai", form.arattai.trim());

      // Backend uses this list to determine which old Cloudinary images were removed.
      formData.append("existingImages", JSON.stringify(existingImages));

      newImages.forEach((image) => {
        formData.append("images", image, image.name);
      });

      await updateAd(id, formData);

      setSuccess("Advertisement updated successfully.");

      setTimeout(() => {
        navigate("/my-ads");
      }, 800);
    } catch (submitError) {
      console.error("Update ad error:", submitError);
      setError(
        submitError?.response?.data?.message ||
          submitError?.message ||
          "Failed to update advertisement. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <div className="flex items-center gap-3 text-zinc-400">
          <Loader2 size={20} className="animate-spin" />
          Loading advertisement...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-zinc-500 transition hover:bg-white/5 hover:text-white"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
            Edit listing
          </p>
          <h1 className="mt-2 text-3xl font-bold">Edit Advertisement</h1>
          <p className="mt-2 text-sm text-zinc-400">
            Update the important information first. Optional details are at the bottom.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-300">
            <div className="flex items-center gap-2">
              <Check size={18} />
              {success}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <section className={sectionClass}>
            <h2 className="text-lg font-semibold">Basic Information</h2>

            <div className="mt-6 space-y-5">
              <div>
                <label htmlFor="title" className={labelClass}>Title</label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  value={form.title}
                  onChange={handleChange}
                  maxLength={100}
                  className={inputClass}
                  disabled={saving}
                />
              </div>

              <div>
                <label htmlFor="description" className={labelClass}>
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={6}
                  maxLength={2000}
                  className={`${inputClass} resize-none`}
                  disabled={saving}
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="age" className={labelClass}>Age</label>
                  <input
                    id="age"
                    name="age"
                    type="number"
                    min="18"
                    max="100"
                    value={form.age}
                    onChange={handleChange}
                    placeholder="18+"
                    className={inputClass}
                    disabled={saving}
                  />
                </div>

                <div>
                  <label htmlFor="category" className={labelClass}>
                    Category
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className={inputClass}
                    disabled={saving}
                  >
                    <option value="">Select category</option>
                    {[...new Set([form.category, ...categories].filter(Boolean))].map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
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
              <label htmlFor="area" className={labelClass}>
                Area <span className="text-zinc-600">(optional)</span>
              </label>
              <input
                id="area"
                name="area"
                type="text"
                value={form.area}
                onChange={handleChange}
                placeholder="Area / locality"
                className={inputClass}
                disabled={saving}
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
                onChange={handleChange}
                disabled={saving}
                placeholder="+91 98765 43210"
              />
              <ContactInput
                label="WhatsApp"
                name="whatsapp"
                value={form.whatsapp}
                onChange={handleChange}
                disabled={saving}
                placeholder="+91 98765 43210"
              />
              <ContactInput
                label="Telegram"
                name="telegram"
                value={form.telegram}
                onChange={handleChange}
                disabled={saving}
                placeholder="@username"
              />
              <ContactInput
                label="Arattai"
                name="arattai"
                value={form.arattai}
                onChange={handleChange}
                disabled={saving}
                placeholder="@username"
              />
            </div>
          </section>

          <section className={sectionClass}>
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">Images</h2>
                <p className="mt-1 text-sm text-zinc-500">
                  {totalImages}/5 images. Keep at least one image.
                </p>
              </div>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={saving || totalImages >= 5}
                className="flex shrink-0 items-center gap-2 rounded-xl border border-zinc-700 px-4 py-2 text-sm text-zinc-300 transition hover:border-zinc-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ImagePlus size={17} />
                Add Images
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                hidden
                onChange={handleNewImages}
              />
            </div>

            {totalImages > 0 ? (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {existingImages.map((image, index) => {
                  const imageUrl =
                    typeof image === "string" ? image : image?.url;

                  return (
                    <div
                      key={`existing-${index}`}
                      className="relative aspect-square overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950"
                    >
                      {imageUrl && (
                        <img
                          src={imageUrl}
                          alt={`Existing ${index + 1}`}
                          className="h-full w-full object-cover"
                        />
                      )}
                      <button
                        type="button"
                        onClick={() => removeExistingImage(index)}
                        disabled={saving}
                        className="absolute right-2 top-2 rounded-full bg-black/80 p-1.5 text-white disabled:opacity-50"
                        aria-label={`Remove existing image ${index + 1}`}
                      >
                        <X size={15} />
                      </button>
                    </div>
                  );
                })}

                {newImages.map((image, index) => {
                  const previewUrl = previewUrls[index];

                  return (
                    <div
                      key={`new-${index}`}
                      className="relative aspect-square overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950"
                    >
                      <img
                        src={previewUrl}
                        alt={`New ${index + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeNewImage(index)}
                        disabled={saving}
                        className="absolute right-2 top-2 rounded-full bg-black/80 p-1.5 text-white disabled:opacity-50"
                        aria-label={`Remove new image ${index + 1}`}
                      >
                        <X size={15} />
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-zinc-800 px-4 py-8 text-center text-sm text-zinc-500">
                No images selected. Add at least one image.
              </div>
            )}
          </section>

          <section className={sectionClass}>
            <h2 className="text-lg font-semibold">Optional Listing Details</h2>
            <p className="mt-2 text-sm text-zinc-500">
              These fields are optional. Skip them if you want to finish quickly.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              <MultiSelectDropdown
                label="Services"
                value={form.services}
                options={getMultiOptions(serviceOptions, form.services)}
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
                options={getMultiOptions(attentionOptions, form.attentionTo)}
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
                options={getMultiOptions(
                  placeOfServiceOptions,
                  form.placeOfService,
                )}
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

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              disabled={saving}
              className="rounded-xl border border-zinc-800 px-6 py-3 text-sm font-medium text-zinc-300 transition hover:border-zinc-600 hover:text-white disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={18} />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default EditAd;
