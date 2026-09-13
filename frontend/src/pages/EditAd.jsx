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

 const parseList = (value) => {
    if (Array.isArray(value)) {
      return value
        .map((item) => String(item).trim())
        .filter(Boolean);
    }

    if (typeof value !== "string") {
      return [];
    }

    const trimmed = value.trim();

    if (!trimmed) {
      return [];
    }

    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
      try {
        const parsed = JSON.parse(trimmed);

        if (Array.isArray(parsed)) {
          return parsed
            .map((item) => String(item).trim())
            .filter(Boolean);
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

const categories = [
  "Call Girl",
  "Male Escort",
  "Massage",
  "Transgender",
  "Adult Meeting",
  "Other",
];

const workTypes = [
  "Individual",
  "Professional",
  "Business",
  "Other",
];

const profileTypes = [
  "Individual",
  "Professional",
  "Business",
];

const bodyTypes = [
  "Slim",
  "Athletic",
  "Average",
  "Curvy",
  "Plus Size",
];

const hairTypes = [
  "Black",
  "Brown",
  "Blonde",
  "Red",
  "Other",
];

const nationalityOptions = [
  "Indian",
  "Other",
];

const ethnicityOptions = [
  "Asian",
  "South Asian",
  "Other",
];

const breastTypes = [
  "Small",
  "Medium",
  "Large",
  "Other",
];

const appearanceOptions = [
  "Natural",
  "Attractive",
  "Elegant",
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

const EditAd = () => {
  const navigate = useNavigate();
  const { id } = useParams();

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
  const [newImages, setNewImages] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [locationSuggestions, setLocationSuggestions] = useState([]);
  const [locationLoading, setLocationLoading] = useState(false);

  const [openMultiDropdown, setOpenMultiDropdown] =
    useState(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!event.target.closest("[data-multi-dropdown]")) {
        setOpenMultiDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const inputClass =
    "w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white outline-none transition focus:border-zinc-500 disabled:cursor-not-allowed disabled:opacity-50";

  const labelClass =
    "mb-2 block text-sm font-medium text-zinc-300";

  const sectionClass =
    "rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 sm:p-6";



  const listToString = (value) =>
    parseList(value).join(", ");

  const getMultiOptions = (options, value) => [
    ...new Set([
      ...parseList(value),
      ...options,
    ]),
  ];

  const toggleMultiValue = (field, value) => {
    setForm((previous) => {
      const currentValues = parseList(previous[field]);

      const nextValues = currentValues.includes(value)
        ? currentValues.filter(
            (item) => item !== value
          )
        : [...currentValues, value];

      return {
        ...previous,
        [field]: nextValues.join(", "),
      };
    });

    setError("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  /*
   * LOAD AD
   */
  useEffect(() => {
    const loadAd = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAdById(id);

        const ad =
          response?.data?.data ||
          response?.data?.ad ||
          response?.data;

        if (!ad) {
          throw new Error("Advertisement not found.");
        }

        const location =
          ad.location || {};

        const contact =
          ad.contact || {};

        setForm({
          title: ad.title || "",
          description: ad.description || "",
          age: ad.age ?? "",
          category: ad.category || "",
          workType: ad.workType || "",

          country: location.country || "",
          state: location.state || "",
          city: location.city || "",
          area: location.area || "",

          ethnicity: ad.ethnicity || "",
          nationality: ad.nationality || "",
          hair: ad.hair || "",
          breast: ad.breast || "",
          bodyType: ad.bodyType || "",
          appearance: ad.appearance || "",
          profileType: ad.profileType || "",

          services: listToString(ad.services),
          attentionTo: listToString(ad.attentionTo),
          placeOfService: listToString(
            ad.placeOfService
          ),

          phone:
            contact.phone ??
            ad.phone ??
            "",
          whatsapp:
            contact.whatsapp ??
            ad.whatsapp ??
            "",
          telegram:
            contact.telegram ??
            ad.telegram ??
            "",
          arattai:
            contact.arattai ??
            ad.arattai ??
            "",
        });

        setExistingImages(
          Array.isArray(ad.images)
            ? ad.images
            : []
        );
      } catch (error) {
        console.error(
          "Load ad error:",
          error
        );

        setError(
          error?.response?.data?.message ||
            error?.message ||
            "Failed to load advertisement."
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadAd();
    }
  }, [id]);

  /*
   * LOCATION API SEARCH
   */
  useEffect(() => {
    const query =
      typeof form.city === "string"
        ? form.city.trim()
        : "";

    if (query.length < 2) {
      setLocationSuggestions([]);
      setLocationLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setLocationLoading(true);

        const response =
          await searchLocations(query);

        setLocationSuggestions(
          Array.isArray(response.data?.data)
            ? response.data.data
            : []
        );
      } catch (error) {
        console.error(
          "Location search error:",
          error
        );

        setLocationSuggestions([]);
      } finally {
        setLocationLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [form.city]);

  const handleLocationInput = (value) => {
    if (
      typeof value === "object" &&
      value !== null
    ) {
      handleLocationSelect(value);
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

  /*
   * IMAGE HANDLERS
   */
  const handleNewImages = (event) => {
    const files = Array.from(
      event.target.files || []
    );

    if (!files.length) return;

    setNewImages((previous) => [
      ...previous,
      ...files,
    ]);

    event.target.value = "";
  };

  const removeExistingImage = (index) => {
    setExistingImages((previous) =>
      previous.filter(
        (_, imageIndex) =>
          imageIndex !== index
      )
    );
  };

  const removeNewImage = (index) => {
    setNewImages((previous) =>
      previous.filter(
        (_, imageIndex) =>
          imageIndex !== index
      )
    );
  };

  /*
   * VALIDATION
   */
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

    if (
      !form.country ||
      !form.state ||
      !form.city
    ) {
      return "Please select a valid location from the suggestions.";
    }

    return "";
  };

  /*
   * SUBMIT
   */
  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationError =
      validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const formData = new FormData();

      formData.append(
        "title",
        form.title.trim()
      );

      formData.append(
        "description",
        form.description.trim()
      );

      formData.append(
        "age",
        form.age
      );

      formData.append(
        "category",
        form.category
      );

      formData.append(
        "workType",
        form.workType
      );

      formData.append(
        "location",
        JSON.stringify({
          country: form.country,
          state: form.state,
          city: form.city,
          area:
            form.area.trim() || null,
        })
      );

      formData.append(
        "ethnicity",
        form.ethnicity
      );

      formData.append(
        "nationality",
        form.nationality
      );

      formData.append(
        "hair",
        form.hair
      );

      formData.append(
        "breast",
        form.breast
      );

      formData.append(
        "bodyType",
        form.bodyType
      );

      formData.append(
        "appearance",
        form.appearance
      );

      formData.append(
        "profileType",
        form.profileType
      );

      formData.append(
        "services",
        JSON.stringify(
          parseList(form.services)
        )
      );

      formData.append(
        "attentionTo",
        JSON.stringify(
          parseList(
            form.attentionTo
          )
        )
      );

      formData.append(
        "placeOfService",
        JSON.stringify(
          parseList(
            form.placeOfService
          )
        )
      );

      formData.append(
        "phone",
        form.phone.trim()
      );

      formData.append(
        "whatsapp",
        form.whatsapp.trim()
      );

      formData.append(
        "telegram",
        form.telegram.trim()
      );

      formData.append(
        "arattai",
        form.arattai.trim()
      );

      formData.append(
        "existingImages",
        JSON.stringify(
          existingImages
        )
      );

      newImages.forEach((image) => {
        formData.append(
          "images",
          image
        );
      });

      await updateAd(id, formData);

      setSuccess(
        "Advertisement updated successfully."
      );

      setTimeout(() => {
        navigate("/my-ads");
      }, 800);
    } catch (error) {
      console.error(
        "Update ad error:",
        error
      );

      setError(
        error?.response?.data?.message ||
          "Failed to update advertisement. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <div className="flex items-center gap-3 text-zinc-400">
          <Loader2
            size={20}
            className="animate-spin"
          />
          Loading advertisement...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">

        {/* BACK */}
        <button
          type="button"
          onClick={() =>
            navigate(-1)
          }
          className="mb-6 flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold">
            Edit Advertisement
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            Update your listing details.
          </p>
        </div>

        {/* ERROR */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-900 bg-red-950/40 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        {/* SUCCESS */}
        {success && (
          <div className="mb-6 rounded-xl border border-green-900 bg-green-950/40 px-4 py-3 text-sm text-green-400">
            <div className="flex items-center gap-2">
              <Check size={18} />
              {success}
            </div>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* BASIC INFORMATION */}
          <section
            className={sectionClass}
          >
            <h2 className="mb-6 text-lg font-semibold">
              Basic Information
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">

              <div className="sm:col-span-2">
                <label
                  htmlFor="title"
                  className={labelClass}
                >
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
                <label
                  htmlFor="description"
                  className={labelClass}
                >
                  Description
                </label>

                <textarea
                  id="description"
                  name="description"
                  value={
                    form.description
                  }
                  onChange={handleChange}
                  rows={5}
                  className={inputClass}
                  disabled={saving}
                />
              </div>

              {/* AGE = NORMAL INPUT */}
              <div>
                <label
                  htmlFor="age"
                  className={labelClass}
                >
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

              {/* CATEGORY */}
              <div>
                <label
                  htmlFor="category"
                  className={labelClass}
                >
                  Category
                </label>

                <select
                  id="category"
                  name="category"
                  value={
                    form.category
                  }
                  onChange={handleChange}
                  className={inputClass}
                  disabled={saving}
                >
                  <option value="">
                    Select category
                  </option>

                  {categories.map(
                    (option) => (
                      <option
                        key={option}
                        value={option}
                      >
                        {option}
                      </option>
                    )
                  )}
                </select>
              </div>

              {/* WORK TYPE */}
              <div>
                <label
                  htmlFor="workType"
                  className={labelClass}
                >
                  Work Type
                </label>

                <select
                  id="workType"
                  name="workType"
                  value={
                    form.workType
                  }
                  onChange={handleChange}
                  className={inputClass}
                  disabled={saving}
                >
                  <option value="">
                    Select work type
                  </option>

                  {workTypes.map(
                    (option) => (
                      <option
                        key={option}
                        value={option}
                      >
                        {option}
                      </option>
                    )
                  )}
                </select>
              </div>

            </div>
          </section>

          {/* LOCATION */}
          <section
            className={sectionClass}
          >
            <div className="mb-6">
              <div className="flex items-center gap-2">
                <MapPin size={19} />

                <h2 className="text-lg font-semibold">
                  Location
                </h2>
              </div>

              <p className="mt-1 text-xs text-zinc-500">
                Search any city, area, state or country and select a location from the suggestions.
              </p>
            </div>

            <div className="space-y-5">

              <SuggestionInput
                label="Location"
                required
                value={form.city}
                onChange={
                  handleLocationInput
                }
                suggestions={
                  locationSuggestions
                }
                placeholder="Search city, area, state or country..."
                loading={
                  locationLoading
                }
              />

              {form.country &&
                form.state &&
                form.city && (
                  <div className="grid gap-5 sm:grid-cols-3">

                    <div>
                      <label
                        className={
                          labelClass
                        }
                      >
                        Country
                      </label>

                      <input
                        value={
                          form.country
                        }
                        readOnly
                        className={`${inputClass} text-zinc-400`}
                      />
                    </div>

                    <div>
                      <label
                        className={
                          labelClass
                        }
                      >
                        State
                      </label>

                      <input
                        value={
                          form.state
                        }
                        readOnly
                        className={`${inputClass} text-zinc-400`}
                      />
                    </div>

                    <div>
                      <label
                        className={
                          labelClass
                        }
                      >
                        City
                      </label>

                      <input
                        value={
                          form.city
                        }
                        readOnly
                        className={`${inputClass} text-zinc-400`}
                      />
                    </div>

                  </div>
                )}

              {/* AREA OPTIONAL */}
              <div>
                <label
                  htmlFor="area"
                  className={labelClass}
                >
                  Area{" "}
                  <span className="text-zinc-600">
                    (optional)
                  </span>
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
          <section
            className={sectionClass}
          >
            <h2 className="mb-6 text-lg font-semibold">
              Profile Details
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">

              <SelectField
                label="Ethnicity"
                name="ethnicity"
                value={
                  form.ethnicity
                }
                options={
                  ethnicityOptions
                }
                onChange={
                  handleChange
                }
                disabled={saving}
              />

              <SelectField
                label="Nationality"
                name="nationality"
                value={
                  form.nationality
                }
                options={
                  nationalityOptions
                }
                onChange={
                  handleChange
                }
                disabled={saving}
              />

              <SelectField
                label="Hair"
                name="hair"
                value={form.hair}
                options={
                  hairTypes
                }
                onChange={
                  handleChange
                }
                disabled={saving}
              />

              <SelectField
                label="Breast"
                name="breast"
                value={
                  form.breast
                }
                options={
                  breastTypes
                }
                onChange={
                  handleChange
                }
                disabled={saving}
              />

              <SelectField
                label="Body Type"
                name="bodyType"
                value={
                  form.bodyType
                }
                options={
                  bodyTypes
                }
                onChange={
                  handleChange
                }
                disabled={saving}
              />

              <SelectField
                label="Appearance"
                name="appearance"
                value={
                  form.appearance
                }
                options={
                  appearanceOptions
                }
                onChange={
                  handleChange
                }
                disabled={saving}
              />

              <SelectField
                label="Profile Type"
                name="profileType"
                value={
                  form.profileType
                }
                options={
                  profileTypes
                }
                onChange={
                  handleChange
                }
                disabled={saving}
              />

            </div>
          </section>

          {/* LISTING DETAILS */}
          <section
            className={sectionClass}
          >
            <h2 className="mb-6 text-lg font-semibold">
              Listing Details
            </h2>

            <div className="grid gap-5 sm:grid-cols-3">

              <MultiSelectDropdown
                label="Services"
                value={
                  form.services
                }
                options={
                  getMultiOptions(
                    serviceOptions,
                    form.services
                  )
                }
                open={
                  openMultiDropdown ===
                  "services"
                }
                onOpen={() =>
                  setOpenMultiDropdown(
                    openMultiDropdown ===
                      "services"
                      ? null
                      : "services"
                  )
                }
                onToggle={(
                  value
                ) =>
                  toggleMultiValue(
                    "services",
                    value
                  )
                }
              />

              <MultiSelectDropdown
                label="Attention To"
                value={
                  form.attentionTo
                }
                options={
                  getMultiOptions(
                    attentionOptions,
                    form.attentionTo
                  )
                }
                open={
                  openMultiDropdown ===
                  "attentionTo"
                }
                onOpen={() =>
                  setOpenMultiDropdown(
                    openMultiDropdown ===
                      "attentionTo"
                      ? null
                      : "attentionTo"
                  )
                }
                onToggle={(
                  value
                ) =>
                  toggleMultiValue(
                    "attentionTo",
                    value
                  )
                }
              />

              <MultiSelectDropdown
                label="Place Of Service"
                value={
                  form.placeOfService
                }
                options={
                  getMultiOptions(
                    placeOfServiceOptions,
                    form.placeOfService
                  )
                }
                open={
                  openMultiDropdown ===
                  "placeOfService"
                }
                onOpen={() =>
                  setOpenMultiDropdown(
                    openMultiDropdown ===
                      "placeOfService"
                      ? null
                      : "placeOfService"
                  )
                }
                onToggle={(
                  value
                ) =>
                  toggleMultiValue(
                    "placeOfService",
                    value
                  )
                }
              />

            </div>
          </section>

          {/* CONTACT */}
          <section
            className={sectionClass}
          >
            <h2 className="mb-6 text-lg font-semibold">
              Contact
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">

              <ContactInput
                label="Phone"
                name="phone"
                value={form.phone}
                onChange={
                  handleChange
                }
                disabled={saving}
              />

              <ContactInput
                label="WhatsApp"
                name="whatsapp"
                value={
                  form.whatsapp
                }
                onChange={
                  handleChange
                }
                disabled={saving}
              />

              <ContactInput
                label="Telegram"
                name="telegram"
                value={
                  form.telegram
                }
                onChange={
                  handleChange
                }
                disabled={saving}
              />

              <ContactInput
                label="Arattai"
                name="arattai"
                value={
                  form.arattai
                }
                onChange={
                  handleChange
                }
                disabled={saving}
              />

            </div>
          </section>

          {/* IMAGES */}
          <section
            className={sectionClass}
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                Images
              </h2>

              <button
                type="button"
                onClick={() =>
                  fileInputRef.current?.click()
                }
                disabled={saving}
                className="flex items-center gap-2 rounded-xl border border-zinc-700 px-4 py-2 text-sm text-zinc-300 transition hover:border-zinc-500 hover:text-white disabled:opacity-50"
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
                onChange={
                  handleNewImages
                }
              />
            </div>

            {(existingImages.length >
              0 ||
              newImages.length >
                0) && (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">

                {existingImages.map(
                  (image, index) => {
                    const imageUrl =
                      typeof image ===
                      "string"
                        ? image
                        : image?.url;

                    return (
                      <div
                        key={`existing-${index}`}
                        className="relative aspect-square overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950"
                      >
                        {imageUrl && (
                          <img
                            src={imageUrl}
                            alt={`Existing ${
                              index + 1
                            }`}
                            className="h-full w-full object-cover"
                          />
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            removeExistingImage(
                              index
                            )
                          }
                          className="absolute right-2 top-2 rounded-full bg-black/80 p-1.5 text-white"
                        >
                          <X
                            size={15}
                          />
                        </button>
                      </div>
                    );
                  }
                )}

                {newImages.map(
                  (image, index) => (
                    <div
                      key={`new-${index}`}
                      className="relative aspect-square overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950"
                    >
                      <img
                        src={URL.createObjectURL(
                          image
                        )}
                        alt={`New ${
                          index + 1
                        }`}
                        className="h-full w-full object-cover"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          removeNewImage(
                            index
                          )
                        }
                        className="absolute right-2 top-2 rounded-full bg-black/80 p-1.5 text-white"
                      >
                        <X
                          size={15}
                        />
                      </button>
                    </div>
                  )
                )}

              </div>
            )}

          </section>

          {/* SAVE */}
          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={() =>
                navigate(-1)
              }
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
                  <Loader2
                    size={18}
                    className="animate-spin"
                  />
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

/*
 * NORMAL SELECT
 */
const SelectField = ({
  label,
  name,
  value,
  options,
  onChange,
  disabled,
}) => {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-zinc-300"
      >
        {label}
      </label>

      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white outline-none transition focus:border-zinc-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <option value="">
          Select {label}
        </option>

        {options.map(
          (option) => (
            <option
              key={option}
              value={option}
            >
              {option}
            </option>
          )
        )}
      </select>
    </div>
  );
};

/*
 * NORMAL CONTACT INPUT
 */
const ContactInput = ({
  label,
  name,
  value,
  onChange,
  disabled,
}) => {
  return (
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
        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white outline-none transition focus:border-zinc-500 disabled:cursor-not-allowed disabled:opacity-50"
        disabled={disabled}
      />
    </div>
  );
};

/*
 * MULTI SELECT DROPDOWN
 */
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
    <div
      className="relative"
      data-multi-dropdown
    >
      <label className="mb-2 block text-sm font-medium text-zinc-300">
        {label}
      </label>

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
          {selected.length > 0 ? (
            selected.map((item) => (
              <span
                key={item}
                className="inline-flex max-w-full items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-1 text-xs text-zinc-200"
              >
                <span className="truncate">
                  {item}
                </span>

                <span
                  role="button"
                  tabIndex={0}
                  onClick={(event) => {
                    event.stopPropagation();
                    onToggle(item);
                  }}
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" ||
                      event.key === " "
                    ) {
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
            <span className="px-1 text-zinc-500">
              Select {label}
            </span>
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
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors duration-150 ${
                  checked
                    ? "bg-zinc-800 text-white"
                    : "text-zinc-300 hover:bg-zinc-900"
                }`}
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all ${
                    checked
                      ? "border-white bg-white"
                      : "border-zinc-600 bg-transparent"
                  }`}
                >
                  {checked && (
                    <Check
                      size={11}
                      className="text-black"
                    />
                  )}
                </span>

                <span className="flex-1">
                  {option}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default EditAd;