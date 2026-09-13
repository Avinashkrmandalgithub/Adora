import { useEffect, useState } from "react";
import { ArrowLeft, Loader2, MapPin, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

import SuggestionInput from "../components/create-ad/SuggestionInput";
import ImageUploader from "../components/create-ad/ImageUploader";

import { categories, profileFields, workTypes } from "../data/adOptions";
import { createAd } from "../services/ad.service";
import { searchLocations } from "../services/location.service";
import Footer from "../components/Footer";

const CreateAd = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    age: "",
    category: "",
    workType: "",
    country: "",
    state: "",
    city: "",
    area: "",
    ethnicity: "",
    nationality: "",
    hair: "",
    breast: "",
    bodyType: "",
    appearance: "",
    profileType: "",
    services: "",
    attentionTo: "",
    placeOfService: "",
    phone: "",
    whatsapp: "",
    telegram: "",
    arattai: "",
  });

  const [images, setImages] = useState([]);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const [locationSuggestions, setLocationSuggestions] = useState([]);
  const [locationLoading, setLocationLoading] = useState(false);

  const inputClass =
    "w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white outline-none transition focus:border-zinc-500";

  const labelClass = "mb-2 block text-sm font-medium text-zinc-300";

  const sectionClass =
    "rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 sm:p-6";

  const parseCommaSeparated = (value) =>
    value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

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
      } catch (error) {
        console.error("Location search error:", error);
        setLocationSuggestions([]);
      } finally {
        setLocationLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [form.city]);

  const handleLocationInput = (value) => {
    if (typeof value === "object" && value !== null) {
      handleLocationSelect(value);
      return;
    }

    setForm((previous) => ({
      ...previous,
      city: value,
      state: "",
      country: "",
    }));

    setLocationSuggestions([]);
    setError("");
  };

  const handleLocationSelect = (location) => {
    setForm((previous) => ({
      ...previous,
      country: location.country || "",
      state: location.state || "",
      city: location.city || "",
      area: location.area || "",
    }));

    setLocationSuggestions([]);
    setError("");
  };

  const validateForm = () => {
    if (!form.title.trim()) {
      return "Title is required.";
    }

    if (!form.description.trim()) {
      return "Description is required.";
    }

    if (!form.age) {
      return "Age is required.";
    }

    if (Number(form.age) < 18) {
      return "Age must be at least 18.";
    }

    if (!form.category) {
      return "Category is required.";
    }

    if (!form.workType) {
      return "Work type is required.";
    }

    if (!form.country || !form.state || !form.city) {
      return "Please select a valid location from the suggestions.";
    }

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

      const formData = new FormData();

      formData.append("title", form.title.trim());
      formData.append("description", form.description.trim());
      formData.append("age", form.age);
      formData.append("category", form.category);
      formData.append("workType", form.workType);

      formData.append(
        "location",
        JSON.stringify({
          country: form.country,
          state: form.state,
          city: form.city,
          area: form.area.trim() || null,
        }),
      );

      formData.append("ethnicity", form.ethnicity);
      formData.append("nationality", form.nationality);
      formData.append("hair", form.hair);
      formData.append("breast", form.breast);
      formData.append("bodyType", form.bodyType);
      formData.append("appearance", form.appearance);
      formData.append("profileType", form.profileType);

      formData.append(
        "services",
        JSON.stringify(parseCommaSeparated(form.services)),
      );

      formData.append(
        "attentionTo",
        JSON.stringify(parseCommaSeparated(form.attentionTo)),
      );

      formData.append(
        "placeOfService",
        JSON.stringify(parseCommaSeparated(form.placeOfService)),
      );

      formData.append(
        "contact",
        JSON.stringify({
          phone: form.phone.trim(),
          whatsapp: form.whatsapp.trim(),
          telegram: form.telegram.trim(),
          arattai: form.arattai.trim(),
        }),
      );

      images.forEach((image) => {
        formData.append("images", image);
      });

      await createAd(formData);

      navigate("/my-ads");
    } catch (error) {
      console.error("Create ad error:", error);

      setError(
        error?.response?.data?.message ||
          "Failed to create ad. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="mb-8">
          <h1 className="text-2xl font-bold">Create Advertisement</h1>

          <p className="mt-2 text-sm text-zinc-500">
            Add your listing details below.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-900 bg-red-950/40 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* BASIC INFORMATION */}
          <section className={sectionClass}>
            <h2 className="mb-6 text-lg font-semibold">Basic Information</h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="title" className={labelClass}>
                  Title
                </label>

                <input
                  id="title"
                  name="title"
                  type="text"
                  value={form.title}
                  onChange={handleChange}
                  className={inputClass}
                  disabled={saving}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="description" className={labelClass}>
                  Description
                </label>

                <textarea
                  id="description"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={5}
                  className={inputClass}
                  disabled={saving}
                />
              </div>

              <div>
                <label htmlFor="age" className={labelClass}>
                  Age
                </label>

                <input
                  id="age"
                  name="age"
                  type="number"
                  min="18"
                  value={form.age}
                  onChange={handleChange}
                  placeholder="Enter age"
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

                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="workType" className={labelClass}>
                  Work Type
                </label>

                <select
                  id="workType"
                  name="workType"
                  value={form.workType}
                  onChange={handleChange}
                  className={inputClass}
                  disabled={saving}
                >
                  <option value="">Select work type</option>

                  {workTypes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* LOCATION */}
          <section className={sectionClass}>
            <div className="mb-6">
              <div className="flex items-center gap-2">
                <MapPin size={19} />

                <h2 className="text-lg font-semibold">Location</h2>
              </div>

              <p className="mt-1 text-xs text-zinc-500">
                Search any city, area, state or country and select a location
                from the suggestions.
              </p>
            </div>

            <div className="space-y-5">
              <SuggestionInput
                label="Location"
                required
                value={form.city}
                onChange={handleLocationInput}
                suggestions={locationSuggestions}
                placeholder="Search city, area, state or country..."
                loading={locationLoading}
              />

              {form.country && form.state && form.city && (
                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label className={labelClass}>Country</label>

                    <input
                      value={form.country}
                      readOnly
                      className={`${inputClass} text-zinc-400`}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>State</label>

                    <input
                      value={form.state}
                      readOnly
                      className={`${inputClass} text-zinc-400`}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>City</label>

                    <input
                      value={form.city}
                      readOnly
                      className={`${inputClass} text-zinc-400`}
                    />
                  </div>
                </div>
              )}

              <div>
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
            </div>
          </section>

          {/* PROFILE DETAILS */}
          <section className={sectionClass}>
            <h2 className="mb-6 text-lg font-semibold">Profile Details</h2>

            <div className="grid gap-5 sm:grid-cols-2">
              {profileFields.map((field) => (
                <div key={field.key}>
                  <label className={labelClass}>{field.label}</label>

                  <input
                    type="text"
                    value={form[field.key]}
                    onChange={(event) =>
                      handleChange({
                        target: {
                          name: field.key,
                          value: event.target.value,
                        },
                      })
                    }
                    placeholder={field.placeholder}
                    className={inputClass}
                    disabled={saving}
                  />
                </div>
              ))}
            </div>
          </section>

          {/* LISTING DETAILS */}
          <section className={sectionClass}>
            <h2 className="mb-6 text-lg font-semibold">Listing Details</h2>

            <div className="grid gap-5 sm:grid-cols-3">
              <MultiSelectDropdown
                label="Services"
                value={form.services}
                options={[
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
                ]}
                onToggle={(value) =>
                  setForm((previous) => {
                    const current = parseCommaSeparated(previous.services);

                    const next = current.includes(value)
                      ? current.filter((item) => item !== value)
                      : [...current, value];

                    return {
                      ...previous,
                      services: next.join(", "),
                    };
                  })
                }
              />

              <MultiSelectDropdown
                label="Attention To"
                value={form.attentionTo}
                options={["Men", "Women", "Couples", "Everyone", "Other"]}
                onToggle={(value) =>
                  setForm((previous) => {
                    const current = parseCommaSeparated(previous.attentionTo);

                    const next = current.includes(value)
                      ? current.filter((item) => item !== value)
                      : [...current, value];

                    return {
                      ...previous,
                      attentionTo: next.join(", "),
                    };
                  })
                }
              />

              <MultiSelectDropdown
                label="Place Of Service"
                value={form.placeOfService}
                options={[
                  "Hotel",
                  "Home",
                  "Office",
                  "Outcall",
                  "Incall",
                  "Other",
                ]}
                onToggle={(value) =>
                  setForm((previous) => {
                    const current = parseCommaSeparated(
                      previous.placeOfService,
                    );

                    const next = current.includes(value)
                      ? current.filter((item) => item !== value)
                      : [...current, value];

                    return {
                      ...previous,
                      placeOfService: next.join(", "),
                    };
                  })
                }
              />
            </div>
          </section>

          {/* CONTACT */}
          <section className={sectionClass}>
            <h2 className="mb-6 text-lg font-semibold">Contact</h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <ContactInput
                label="Phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                disabled={saving}
              />

              <ContactInput
                label="WhatsApp"
                name="whatsapp"
                value={form.whatsapp}
                onChange={handleChange}
                disabled={saving}
              />

              <ContactInput
                label="Telegram"
                name="telegram"
                value={form.telegram}
                onChange={handleChange}
                disabled={saving}
              />

              <ContactInput
                label="Arattai"
                name="arattai"
                value={form.arattai}
                onChange={handleChange}
                disabled={saving}
              />
            </div>
          </section>

          {/* IMAGES */}
          <section className={sectionClass}>
            <h2 className="mb-6 text-lg font-semibold">Images</h2>

            <ImageUploader images={images} setImages={setImages} />
          </section>

          {/* SUBMIT */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Plus size={18} />
                  Create Advertisement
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

const ContactInput = ({ label, name, value, onChange, disabled }) => (
  <div>
    <label
      htmlFor={name}
      className="mb-2 block text-sm font-medium text-zinc-300"
    >
      {label}
    </label>

    <input
      id={name}
      name={name}
      type="text"
      value={value}
      onChange={onChange}
      className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white outline-none transition focus:border-zinc-500"
      disabled={disabled}
    />
  </div>
);

const MultiSelectDropdown = ({ label, value, options, onToggle }) => {
  const [open, setOpen] = useState(false);

  const selected = value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  return (
    <div className="relative">
      <label className="mb-2 block text-sm font-medium text-zinc-300">
        {label}
      </label>

      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        className="flex w-full items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-left text-sm text-white"
      >
        <span className={selected.length ? "text-white" : "text-zinc-500"}>
          {selected.length ? selected.join(", ") : `Select ${label}`}
        </span>

        <span>⌄</span>
      </button>

      {open && (
        <div className="absolute z-30 mt-2 max-h-60 w-full overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-950 p-2 shadow-xl">
          {options.map((option) => {
            const checked = selected.includes(option);

            return (
              <label
                key={option}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-900"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggle(option)}
                />

                <span>{option}</span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CreateAd;
