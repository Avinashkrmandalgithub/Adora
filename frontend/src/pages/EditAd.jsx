import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  ImagePlus,
  Loader2,
  MapPin,
  Save,
  X,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import { getAdById, updateAd } from "../services/ad.service";
import { searchLocations } from "../services/location.service";

const categories = [
  "Classifieds",
  "Vehicles",
  "Property",
  "Electronics",
  "Fashion",
  "Home & Garden",
  "Community",
  "Other",
];

const workTypes = [
  "Individual",
  "Professional",
  "Business",
  "Other",
];

const profileTypes = ["Individual", "Professional", "Business"];

const bodyTypes = ["Slim", "Athletic", "Average", "Curvy", "Plus Size"];

const hairTypes = ["Black", "Brown", "Blonde", "Red", "Other"];

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none transition duration-200 placeholder:text-zinc-600 focus:border-violet-500/50 focus:bg-white/[0.02] focus:ring-2 focus:ring-violet-500/10";

const selectClass =
  "w-full appearance-none rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none transition duration-200 focus:border-violet-500/50 focus:bg-[#09090b] focus:ring-2 focus:ring-violet-500/10 [&>option]:bg-[#111114] [&>option]:text-white";

const labelClass = "mb-2 block text-sm font-medium text-zinc-300";

const sectionClass =
  "rounded-2xl border border-white/10 bg-[#111114] p-5 shadow-sm transition duration-200 hover:border-white/[0.14] sm:p-6";

const EditAd = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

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

  const [existingImages, setExistingImages] = useState([]);
  const [originalImages, setOriginalImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [locationSuggestions, setLocationSuggestions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const totalImages = existingImages.length + newImages.length;

  const parseList = (value) =>
    value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

  const listToString = (value) =>
    Array.isArray(value) ? value.join(", ") : "";

  const fetchAd = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAdById(id);
      const ad = response.data?.data;

      if (!ad) {
        setError("Ad not found.");
        return;
      }

      setForm({
        title: ad.title || "",
        description: ad.description || "",
        age: ad.age || "",
        category: ad.category || "",
        workType: ad.workType || "",

        country: ad.location?.country || "",
        state: ad.location?.state || "",
        city: ad.location?.city || "",
        area: ad.location?.area || "",

        ethnicity: ad.profile?.ethnicity || "",
        nationality: ad.profile?.nationality || "",
        hair: ad.profile?.hair || "",
        breast: ad.profile?.breast || "",
        bodyType: ad.profile?.bodyType || "",
        appearance: ad.profile?.appearance || "",
        profileType: ad.profile?.profileType || "",

        services: listToString(ad.services),
        attentionTo: listToString(ad.attentionTo),
        placeOfService: listToString(ad.placeOfService),

        phone: ad.contact?.phone || "",
        whatsapp: ad.contact?.whatsapp || "",
        telegram: ad.contact?.telegram || "",
        arattai: ad.contact?.arattai || "",
      });

      const images = ad.images || [];

      setExistingImages(images);
      setOriginalImages(images);
    } catch (error) {
      console.error("Failed to fetch ad:", error);

      setError(error.response?.data?.message || "Unable to load this ad.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAd();
  }, [id]);

  useEffect(() => {
    return () => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previewUrls]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleCityChange = async (event) => {
    const value = event.target.value;

    setForm((previous) => ({
      ...previous,
      city: value,
      state: "",
      country: "",
    }));

    setError("");

    if (!value.trim()) {
      setLocationSuggestions([]);
      return;
    }

    try {
      const response = await searchLocations(value.trim());

      const suggestions = response.data?.data || response.data?.locations || [];

      setLocationSuggestions(Array.isArray(suggestions) ? suggestions : []);
    } catch (error) {
      console.error("Location search failed:", error);
      setLocationSuggestions([]);
    }
  };

  const handleLocationSelect = (location) => {
    setForm((previous) => ({
      ...previous,
      city: location.city || "",
      state: location.state || "",
      country: location.country || "India",
      area: location.area || previous.area,
    }));

    setLocationSuggestions([]);
    setError("");
  };

  const handleImages = (event) => {
    const selectedFiles = Array.from(event.target.files || []);

    event.target.value = "";
    setError("");

    if (!selectedFiles.length) {
      return;
    }

    if (totalImages + selectedFiles.length > 5) {
      setError(
        `You can have a maximum of 5 images. You can add ${
          5 - totalImages
        } more.`,
      );
      return;
    }

    const invalidFile = selectedFiles.find(
      (file) => !file.type.startsWith("image/"),
    );

    if (invalidFile) {
      setError("Only image files are allowed.");
      return;
    }

    const oversizedFile = selectedFiles.find(
      (file) => file.size > 5 * 1024 * 1024,
    );

    if (oversizedFile) {
      setError("Each image must be smaller than 5MB.");
      return;
    }

    const urls = selectedFiles.map((file) => URL.createObjectURL(file));

    setNewImages((previous) => [...previous, ...selectedFiles]);
    setPreviewUrls((previous) => [...previous, ...urls]);
  };

  const removeExistingImage = (publicId) => {
    if (existingImages.length <= 1 && !newImages.length) {
      setError("At least one image is required.");
      return;
    }

    setExistingImages((previous) =>
      previous.filter((image) => image.publicId !== publicId),
    );

    setError("");
  };

  const removeNewImage = (index) => {
    const url = previewUrls[index];

    if (url) {
      URL.revokeObjectURL(url);
    }

    setNewImages((previous) => previous.filter((_, i) => i !== index));

    setPreviewUrls((previous) => previous.filter((_, i) => i !== index));

    setError("");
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

    if (form.description.trim().length > 2000) {
      return "Description cannot exceed 2000 characters.";
    }

    if (!form.age) {
      return "Age is required.";
    }

    const age = Number(form.age);

    if (!Number.isInteger(age) || age < 18 || age > 100) {
      return "Age must be between 18 and 100.";
    }

    if (!form.category) {
      return "Please select a category.";
    }

    if (!form.workType) {
      return "Please select a work type.";
    }

    if (!form.country.trim()) {
      return "Country is required.";
    }

    if (!form.state.trim()) {
      return "State is required.";
    }

    if (!form.city.trim()) {
      return "City is required.";
    }

    if (
      !form.phone.trim() &&
      !form.whatsapp.trim() &&
      !form.telegram.trim() &&
      !form.arattai.trim()
    ) {
      return "At least one contact method is required.";
    }

    if (totalImages === 0) {
      return "Please keep at least one image.";
    }

    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    try {
      setSaving(true);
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
          country: form.country.trim(),
          state: form.state.trim(),
          city: form.city.trim(),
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

      formData.append("services", JSON.stringify(parseList(form.services)));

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

      const currentPublicIds = existingImages.map((image) => image.publicId);

      const removeImages = originalImages
        .filter((image) => !currentPublicIds.includes(image.publicId))
        .map((image) => ({
          publicId: image.publicId,
        }));

      formData.append("removeImages", JSON.stringify(removeImages));

      newImages.forEach((image) => {
        formData.append("images", image);
      });

      const response = await updateAd(id, formData);
      const updatedAd = response.data?.data;

      if (updatedAd?._id) {
        navigate(`/ads/${updatedAd._id}`, {
          replace: true,
        });
      } else {
        navigate("/my-ads", {
          replace: true,
        });
      }
    } catch (error) {
      console.error("Update ad error:", error);

      setError(error.response?.data?.message || "Unable to update this ad.");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#09090b] px-5 py-8 text-white sm:px-8">
        <div className="mx-auto max-w-5xl animate-pulse">
          <div className="h-5 w-28 rounded bg-white/5" />

          <div className="mt-10 h-8 w-64 rounded bg-white/5" />
          <div className="mt-3 h-4 w-96 max-w-full rounded bg-white/5" />

          <div className="mt-8 space-y-6">
            {[1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className="h-48 rounded-2xl border border-white/5 bg-[#111114]"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error && !form.title) {
    return (
      <div className="min-h-screen bg-[#09090b] px-5 py-10 text-white sm:px-8">
        <div className="mx-auto max-w-4xl">
          <button
            type="button"
            onClick={() => navigate("/my-ads")}
            className="flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
          >
            <ArrowLeft size={18} />
            Back to My Ads
          </button>

          <div className="mt-10 rounded-2xl border border-red-500/20 bg-red-500/10 p-5 text-sm text-red-300">
            {error}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090b]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
          <button
            type="button"
            onClick={() => navigate("/my-ads")}
            disabled={saving}
            className="group flex items-center gap-2 rounded-lg py-2 text-sm font-medium text-zinc-400 transition hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ArrowLeft
              size={18}
              className="transition-transform group-hover:-translate-x-0.5"
            />
            <span>Back to My Ads</span>
          </button>

          <div className="hidden text-right sm:block">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-600">
              Manage listing
            </p>

            <p className="mt-0.5 text-sm font-semibold text-white">Edit Ad</p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-8 sm:px-8 lg:py-12">
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-400">
                Manage listing
              </p>

              <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                Edit your advertisement
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-500">
                Update your listing information, contacts and images. Changes
                will be visible immediately after saving.
              </p>
            </div>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300"
          >
            <div className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-red-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <section className={sectionClass}>
            <div className="mb-6">
              <h2 className="text-lg font-semibold">Basic Information</h2>

              <p className="mt-1 text-xs text-zinc-500">
                Update the main information shown on your listing.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label htmlFor="title" className={labelClass}>
                  Title
                </label>

                <input
                  id="title"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  maxLength={100}
                  className={inputClass}
                  placeholder="Enter ad title"
                  disabled={saving}
                />

                <div className="mt-1 flex justify-end text-xs text-zinc-600">
                  {form.title.length}/100
                </div>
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
                  maxLength={2000}
                  rows={7}
                  className={`${inputClass} resize-none`}
                  placeholder="Describe your listing..."
                  disabled={saving}
                />

                <div className="mt-1 flex justify-end text-xs text-zinc-600">
                  {form.description.length}/2000
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label htmlFor="age" className={labelClass}>
                    Age
                  </label>

                  <input
                    id="age"
                    name="age"
                    type="number"
                    min="18"
                    max="100"
                    value={form.age}
                    onChange={handleChange}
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
                    className={selectClass}
                    disabled={saving}
                  >
                    <option value="" className="bg-[#111114] text-zinc-500">Select category</option>

                    {categories.map((category) => (
                      <option key={category} value={category} className="bg-[#111114] text-white">
                        {category}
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
                    className={selectClass}
                    disabled={saving}
                  >
                    <option value="" className="bg-[#111114] text-zinc-500">Select type</option>

                    {workTypes.map((type) => (
                      <option key={type} value={type} className="bg-[#111114] text-white">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </section>

          <section className={sectionClass}>
            <div className="mb-6">
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-violet-400" />

                <h2 className="text-lg font-semibold">Location</h2>
              </div>

              <p className="mt-1 text-xs text-zinc-500">
                Make sure your location is accurate for better discovery.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="country" className={labelClass}>
                  Country
                </label>

                <input
                  id="country"
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="India"
                  disabled={saving}
                />
              </div>

              <div>
                <label htmlFor="state" className={labelClass}>
                  State
                </label>

                <input
                  id="state"
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="West Bengal"
                  disabled={saving}
                />
              </div>

              <div className="relative">
                <label htmlFor="city" className={labelClass}>
                  City
                </label>

                <input
                  id="city"
                  name="city"
                  value={form.city}
                  onChange={handleCityChange}
                  autoComplete="off"
                  className={inputClass}
                  placeholder="Kolkata"
                  disabled={saving}
                />

                {locationSuggestions.length > 0 && (
                  <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-60 overflow-y-auto rounded-xl border border-white/10 bg-[#18181c] p-1 shadow-2xl">
                    {locationSuggestions.map((location, index) => (
                      <button
                        key={`${location.city}-${location.state}-${index}`}
                        type="button"
                        onClick={() => handleLocationSelect(location)}
                        className="flex w-full items-start gap-3 rounded-lg px-3 py-3 text-left transition hover:bg-white/5"
                      >
                        <MapPin
                          size={16}
                          className="mt-0.5 shrink-0 text-violet-400"
                        />

                        <span>
                          <span className="block text-sm font-medium text-white">
                            {location.city}
                          </span>

                          <span className="text-xs text-zinc-500">
                            {[location.area, location.state, location.country]
                              .filter(Boolean)
                              .join(", ")}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="area" className={labelClass}>
                  Area
                </label>

                <input
                  id="area"
                  name="area"
                  value={form.area}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Area / locality"
                  disabled={saving}
                />
              </div>
            </div>
          </section>

          <section className={sectionClass}>
            <div className="mb-6">
              <h2 className="text-lg font-semibold">Profile Details</h2>

              <p className="mt-1 text-xs text-zinc-500">
                Keep your profile attributes accurate.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className={labelClass}>Profile Type</label>

                <select
                  name="profileType"
                  value={form.profileType}
                  onChange={handleChange}
                  className={selectClass}
                  disabled={saving}
                >
                  <option value="" className="bg-[#111114] text-zinc-500">Select profile type</option>

                  {profileTypes.map((type) => (
                    <option key={type} value={type} className="bg-[#111114] text-white">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Nationality</label>

                <input
                  name="nationality"
                  value={form.nationality}
                  onChange={handleChange}
                  className={inputClass}
                  disabled={saving}
                />
              </div>

              <div>
                <label className={labelClass}>Ethnicity</label>

                <input
                  name="ethnicity"
                  value={form.ethnicity}
                  onChange={handleChange}
                  className={inputClass}
                  disabled={saving}
                />
              </div>

              <div>
                <label className={labelClass}>Hair</label>

                <select
                  name="hair"
                  value={form.hair}
                  onChange={handleChange}
                  className={selectClass}
                  disabled={saving}
                >
                  <option value="" className="bg-[#111114] text-zinc-500">Select hair</option>

                  {hairTypes.map((type) => (
                    <option key={type} value={type} className="bg-[#111114] text-white">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Body Type</label>

                <select
                  name="bodyType"
                  value={form.bodyType}
                  onChange={handleChange}
                  className={selectClass}
                  disabled={saving}
                >
                  <option value="" className="bg-[#111114] text-zinc-500">Select body type</option>

                  {bodyTypes.map((type) => (
                    <option key={type} value={type} className="bg-[#111114] text-white">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Breast</label>

                <input
                  name="breast"
                  value={form.breast}
                  onChange={handleChange}
                  className={inputClass}
                  disabled={saving}
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <label className={labelClass}>Appearance</label>

                <input
                  name="appearance"
                  value={form.appearance}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Describe appearance"
                  disabled={saving}
                />
              </div>
            </div>
          </section>

          <section className={sectionClass}>
            <div className="mb-6">
              <h2 className="text-lg font-semibold">Listing Details</h2>

              <p className="mt-1 text-xs text-zinc-500">
                Separate multiple values with commas.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label className={labelClass}>Services</label>

                <input
                  name="services"
                  value={form.services}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Service 1, Service 2, Service 3"
                  disabled={saving}
                />
              </div>

              <div>
                <label className={labelClass}>Attention To</label>

                <input
                  name="attentionTo"
                  value={form.attentionTo}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Option 1, Option 2"
                  disabled={saving}
                />
              </div>

              <div>
                <label className={labelClass}>Place Of Service</label>

                <input
                  name="placeOfService"
                  value={form.placeOfService}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Hotel, Home, Office"
                  disabled={saving}
                />
              </div>
            </div>
          </section>

          <section className={sectionClass}>
            <div className="mb-6">
              <h2 className="text-lg font-semibold">Contact Information</h2>

              <p className="mt-1 text-xs text-zinc-500">
                Add at least one way for interested users to contact you.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {[
                ["phone", "Phone", "+919876543210"],
                ["whatsapp", "WhatsApp", "+919876543210"],
                ["telegram", "Telegram", "@username"],
                ["arattai", "Arattai", "@username"],
              ].map(([name, label, placeholder]) => (
                <div key={name}>
                  <label htmlFor={name} className={labelClass}>
                    {label}
                  </label>

                  <input
                    id={name}
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    placeholder={placeholder}
                    className={inputClass}
                    disabled={saving}
                  />
                </div>
              ))}
            </div>
          </section>

          <section className={sectionClass}>
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">Images</h2>

                <p className="mt-1 text-xs text-zinc-500">
                  Maximum 5 images · 5MB each
                </p>
              </div>

              <span className="shrink-0 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-400">
                {totalImages}/5
              </span>
            </div>

            {totalImages > 0 && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                {existingImages.map((image, index) => (
                  <div
                    key={image.publicId}
                    className="group relative aspect-square overflow-hidden rounded-xl border border-white/10 bg-black"
                  >
                    <img
                      src={image.url}
                      alt={`Listing image ${index + 1}`}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      loading="lazy"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 opacity-0 transition group-hover:opacity-100" />

                    {index === 0 && (
                      <span className="absolute bottom-2 left-2 flex items-center gap-1 rounded-md bg-black/75 px-2 py-1 text-[9px] font-bold text-white backdrop-blur-sm">
                        <Check size={10} />
                        COVER
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => removeExistingImage(image.publicId)}
                      disabled={saving}
                      className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/80 text-white shadow-lg transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-50 sm:opacity-0 sm:group-hover:opacity-100"
                      aria-label="Remove image"
                    >
                      <X size={15} />
                    </button>
                  </div>
                ))}

                {previewUrls.map((url, index) => (
                  <div
                    key={url}
                    className="group relative aspect-square overflow-hidden rounded-xl border border-violet-500/20 bg-black"
                  >
                    <img
                      src={url}
                      alt={`New image ${index + 1}`}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-violet-950/40 via-transparent to-transparent" />

                    <span className="absolute bottom-2 left-2 rounded-md bg-violet-600/90 px-2 py-1 text-[9px] font-bold text-white">
                      NEW
                    </span>

                    <button
                      type="button"
                      onClick={() => removeNewImage(index)}
                      disabled={saving}
                      className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/80 text-white shadow-lg transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-50 sm:opacity-0 sm:group-hover:opacity-100"
                      aria-label="Remove new image"
                    >
                      <X size={15} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {totalImages < 5 && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={saving}
                className="mt-5 flex w-full flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#09090b] px-6 py-8 transition duration-200 hover:border-violet-500/40 hover:bg-violet-500/[0.03] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/5 transition group-hover:bg-violet-500/10">
                  <ImagePlus size={20} className="text-zinc-300" />
                </div>

                <p className="text-sm font-semibold">Add more images</p>

                <p className="mt-1 text-xs text-zinc-600">
                  PNG, JPG, WEBP · Up to 5MB
                </p>
              </button>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              multiple
              onChange={handleImages}
              className="hidden"
            />
          </section>

          <div className="sticky bottom-4 z-30">
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#111114]/95 p-3 shadow-2xl shadow-black/40 backdrop-blur-xl sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => navigate("/my-ads")}
                disabled={saving}
                className="rounded-xl border border-white/10 px-6 py-3 text-sm font-semibold text-zinc-300 transition hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-violet-950/30 transition hover:bg-violet-500 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Saving changes...
                  </>
                ) : (
                  <>
                    <Save size={17} />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
};

export default EditAd;
