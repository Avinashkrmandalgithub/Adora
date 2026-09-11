import { useEffect, useState } from "react";
import { ArrowLeft, Loader2, MapPin, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

import SuggestionInput from "../components/create-ad/SuggestionInput";
import ImageUploader from "../components/create-ad/ImageUploader";

import { categories, profileFields, workTypes } from "../data/adOptions";
import { createAd } from "../services/ad.service";
import api from "../services/api";

const initialForm = {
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
};

const CreateAd = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);

  const [images, setImages] = useState([]);

  const [locationSuggestions, setLocationSuggestions] = useState([]);
  const [locationLoading, setLocationLoading] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
  };

  const handleLocationInput = (value) => {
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
      country: location.country || "India",
      state: location.state || "",
      city: location.city || "",
    }));

    setLocationSuggestions([]);
    setError("");
  };

  const handleImages = (event) => {
    const selectedFiles = Array.from(event.target.files || []);

    if (!selectedFiles.length) {
      return;
    }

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

    event.target.value = "";
  };

  const removeImage = (index) => {
    setImages((previous) =>
      previous.filter((_, imageIndex) => imageIndex !== index),
    );
  };

  const parseCommaSeparated = (value) => {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  };

  const validateForm = () => {
    if (!form.title.trim()) {
      return "Title is required.";
    }

    if (form.title.trim().length < 3) {
      return "Title must be at least 3 characters.";
    }

    if (!form.description.trim()) {
      return "Description is required.";
    }

    if (!form.category) {
      return "Please select a category.";
    }

    if (!form.workType) {
      return "Please select a work type.";
    }

    const age = Number(form.age);

    if (!form.age || !Number.isInteger(age) || age < 18 || age > 100) {
      return "Age must be between 18 and 100.";
    }

    if (!form.country || !form.state || !form.city) {
      return "Please select a valid Indian location from the suggestions.";
    }

    if (images.length === 0) {
      return "Please upload at least one image.";
    }

    const hasContact = [
      form.phone,
      form.whatsapp,
      form.telegram,
      form.arattai,
    ].some((value) => value.trim());

    if (!hasContact) {
      return "Please add at least one contact method.";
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
      setLoading(true);
      setError("");

      const formData = new FormData();

      formData.append("title", form.title.trim());
      formData.append("description", form.description.trim());
      formData.append("age", String(Number(form.age)));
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

      formData.append(
        "profile",
        JSON.stringify({
          ethnicity: form.ethnicity.trim() || null,
          nationality: form.nationality.trim() || null,
          hair: form.hair.trim() || null,
          breast: form.breast.trim() || null,
          bodyType: form.bodyType.trim() || null,
          appearance: form.appearance.trim() || null,
          profileType: form.profileType.trim() || null,
        }),
      );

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
          phone: form.phone.trim() || null,
          whatsapp: form.whatsapp.trim() || null,
          telegram: form.telegram.trim() || null,
          arattai: form.arattai.trim() || null,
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
        error.response?.data?.message || "Unable to create your advertisement.",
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
            Add clear and accurate information so people can find your listing.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* BASIC INFORMATION */}

          <section className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-6">
            <h2 className="text-lg font-semibold">Basic information</h2>

            <div className="mt-6 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                  Title <span className="text-red-400">*</span>
                </label>

                <input
                  type="text"
                  value={form.title}
                  onChange={(event) => updateField("title", event.target.value)}
                  placeholder="What are you offering?"
                  maxLength={100}
                  className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-white/30"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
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
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-white/30"
                />
              </div>

              <div className="grid gap-5 md:grid-cols-3">
                <SuggestionInput
                  label="Category"
                  required
                  value={form.category}
                  onChange={(value) => updateField("category", value)}
                  suggestions={categories}
                  placeholder="Select category..."
                />

                <SuggestionInput
                  label="Work Type"
                  required
                  value={form.workType}
                  onChange={(value) => updateField("workType", value)}
                  suggestions={workTypes}
                  placeholder="Select work type..."
                />

                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-300">
                    Age <span className="text-red-400">*</span>
                  </label>

                  <input
                    type="number"
                    min="18"
                    max="100"
                    value={form.age}
                    onChange={(event) => updateField("age", event.target.value)}
                    placeholder="18+"
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-white/30"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* LOCATION */}

          <section className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <MapPin size={19} />
              <h2 className="text-lg font-semibold">Location</h2>
            </div>

            <p className="mt-2 text-sm text-zinc-500">
              Search and select a city in India.
            </p>

            <div className="mt-6">
              <SuggestionInput
                label="City"
                required
                value={form.city}
                onChange={handleLocationInput}
                suggestions={locationSuggestions}
                placeholder="Type city name..."
                loading={locationLoading}
              />
            </div>

            {form.country && form.state && form.city && (
              <div className="mt-5 grid gap-5 md:grid-cols-3">
                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-300">
                    Country
                  </label>

                  <input
                    value={form.country}
                    readOnly
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-zinc-400 outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-300">
                    State
                  </label>

                  <input
                    value={form.state}
                    readOnly
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-zinc-400 outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-300">
                    City
                  </label>

                  <input
                    value={form.city}
                    readOnly
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-zinc-400 outline-none"
                  />
                </div>
              </div>
            )}

            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium text-zinc-300">
                Area <span className="text-zinc-600">(optional)</span>
              </label>

              <input
                type="text"
                value={form.area}
                onChange={(event) => updateField("area", event.target.value)}
                placeholder="Area / locality"
                className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-white/30"
              />
            </div>
          </section>

          {/* PROFILE */}

          <section className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-6">
            <h2 className="text-lg font-semibold">Profile information</h2>

            <p className="mt-2 text-sm text-zinc-500">
              Optional information that can help users understand the listing.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {profileFields.map((field) => (
                <div key={field.key}>
                  <label className="mb-2 block text-sm font-medium text-zinc-300">
                    {field.label}
                  </label>

                  <input
                    type="text"
                    value={form[field.key]}
                    onChange={(event) =>
                      updateField(field.key, event.target.value)
                    }
                    placeholder={field.placeholder}
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-white/30"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* SERVICES */}

          <section className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-6">
            <h2 className="text-lg font-semibold">Listing details</h2>

            <p className="mt-2 text-sm text-zinc-500">
              For multiple values, separate them with commas.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                  Services
                </label>

                <input
                  type="text"
                  value={form.services}
                  onChange={(event) =>
                    updateField("services", event.target.value)
                  }
                  placeholder="Service 1, Service 2, Service 3"
                  className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-white/30"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                  Attention To
                </label>

                <input
                  type="text"
                  value={form.attentionTo}
                  onChange={(event) =>
                    updateField("attentionTo", event.target.value)
                  }
                  placeholder="Option 1, Option 2"
                  className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-white/30"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                  Place of Service
                </label>

                <input
                  type="text"
                  value={form.placeOfService}
                  onChange={(event) =>
                    updateField("placeOfService", event.target.value)
                  }
                  placeholder="Option 1, Option 2"
                  className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-white/30"
                />
              </div>
            </div>
          </section>

          {/* CONTACT */}

          <section className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-6">
            <h2 className="text-lg font-semibold">Contact</h2>

            <p className="mt-2 text-sm text-zinc-500">
              At least one contact method is required.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {[
                {
                  key: "phone",
                  label: "Phone",
                  placeholder: "+91 98765 43210",
                },
                {
                  key: "whatsapp",
                  label: "WhatsApp",
                  placeholder: "+91 98765 43210",
                },
                {
                  key: "telegram",
                  label: "Telegram",
                  placeholder: "@username",
                },
                {
                  key: "arattai",
                  label: "Arattai",
                  placeholder: "@username",
                },
              ].map((field) => (
                <div key={field.key}>
                  <label className="mb-2 block text-sm font-medium text-zinc-300">
                    {field.label}
                  </label>

                  <input
                    type="text"
                    value={form[field.key]}
                    onChange={(event) =>
                      updateField(field.key, event.target.value)
                    }
                    placeholder={field.placeholder}
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-white/30"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* IMAGES */}

          <ImageUploader
            images={images}
            onAdd={handleImages}
            onRemove={removeImage}
          />

          {/* ERROR */}

          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          {/* SUBMIT */}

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
    </div>
  );
};

export default CreateAd;
