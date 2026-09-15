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

/*
|--------------------------------------------------------------------------
| OPTIONS
|--------------------------------------------------------------------------
| These values match the Edit Ad dropdown options.
|--------------------------------------------------------------------------
*/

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

/*
|--------------------------------------------------------------------------
| HELPERS
|--------------------------------------------------------------------------
*/

const parseList = (value) => {
  if (Array.isArray(value)) {
    return value
      .map((item) => String(item).trim())
      .filter(Boolean);
  }

  if (typeof value !== "string") {
    return [];
  }

  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
};

const listToString = (value) => {
  return parseList(value).join(", ");
};

/*
|--------------------------------------------------------------------------
| CREATE AD
|--------------------------------------------------------------------------
*/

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

  /*
  |--------------------------------------------------------------------------
  | MULTI DROPDOWN STATE
  |--------------------------------------------------------------------------
  */

  const [openMultiDropdown, setOpenMultiDropdown] = useState(null);

  /*
  |--------------------------------------------------------------------------
  | COMMON CLASSES
  |--------------------------------------------------------------------------
  */

  const inputClass =
    "w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white outline-none transition focus:border-zinc-500 disabled:cursor-not-allowed disabled:opacity-50";

  const labelClass =
    "mb-2 block text-sm font-medium text-zinc-300";

  const sectionClass =
    "rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 sm:p-6";

  /*
  |--------------------------------------------------------------------------
  | OUTSIDE CLICK
  |--------------------------------------------------------------------------
  */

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

  /*
  |--------------------------------------------------------------------------
  | BASIC CHANGE
  |--------------------------------------------------------------------------
  */

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  /*
  |--------------------------------------------------------------------------
  | LOCATION SEARCH
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    const query =
      typeof form.city === "string"
        ? form.city.trim()
        : "";

    if (query.length < 2) {
      const resetTimer = setTimeout(() => {
        setLocationSuggestions([]);
        setLocationLoading(false);
      }, 0);

      return () => clearTimeout(resetTimer);
    }

    const timer = setTimeout(async () => {
      try {
        setLocationLoading(true);

        const response = await searchLocations(query);

        setLocationSuggestions(
          Array.isArray(response.data?.data)
            ? response.data.data
            : [],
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

  /*
  |--------------------------------------------------------------------------
  | LOCATION INPUT
  |--------------------------------------------------------------------------
  */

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
      area: "",
    }));

    setLocationSuggestions([]);
    setError("");
  };

  /*
  |--------------------------------------------------------------------------
  | LOCATION SELECT
  |--------------------------------------------------------------------------
  */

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
  |--------------------------------------------------------------------------
  | IMAGE ADD
  |--------------------------------------------------------------------------
  */

  const handleImageAdd = (event) => {
    const files = Array.from(event.target.files || []);

    if (!files.length) {
      return;
    }

    const validFiles = files.filter((file) => {
      if (!file.type.startsWith("image/")) {
        return false;
      }

      if (file.size > 5 * 1024 * 1024) {
        return false;
      }

      return true;
    });

    setImages((previous) => {
      const remaining = 5 - previous.length;

      return [
        ...previous,
        ...validFiles.slice(0, remaining),
      ];
    });

    // Allow selecting the same file again
    event.target.value = "";

    setError("");
  };

  /*
  |--------------------------------------------------------------------------
  | IMAGE REMOVE
  |--------------------------------------------------------------------------
  */

  const handleImageRemove = (index) => {
    setImages((previous) =>
      previous.filter(
        (_, imageIndex) => imageIndex !== index,
      ),
    );

    setError("");
  };

  /*
  |--------------------------------------------------------------------------
  | TOGGLE MULTI SELECT
  |--------------------------------------------------------------------------
  */

  const toggleMultiValue = (field, value) => {
    setForm((previous) => {
      const current = parseList(previous[field]);

      const next = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];

      return {
        ...previous,
        [field]: listToString(next),
      };
    });

    setError("");
  };

  /*
  |--------------------------------------------------------------------------
  | VALIDATION
  |--------------------------------------------------------------------------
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

    if (!form.country || !form.state || !form.city) {
      return "Please select a valid location from the suggestions.";
    }

    if (!images.length) {
      return "At least one image is required.";
    }

    if (images.length > 5) {
      return "Maximum 5 images are allowed.";
    }

    const invalidImage = images.find(
      (image) =>
        !image.type.startsWith("image/") ||
        image.size > 5 * 1024 * 1024,
    );

    if (invalidImage) {
      return "Each image must be an image file smaller than 5MB.";
    }

    if (
      !form.phone.trim() &&
      !form.whatsapp.trim() &&
      !form.telegram.trim() &&
      !form.arattai.trim()
    ) {
      return "At least one contact method is required.";
    }

    return "";
  };

  /*
  |--------------------------------------------------------------------------
  | SUBMIT
  |--------------------------------------------------------------------------
  */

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

      /*
      |--------------------------------------------------------------------------
      | BASIC INFORMATION
      |--------------------------------------------------------------------------
      */

      formData.append(
        "title",
        form.title.trim(),
      );

      formData.append(
        "description",
        form.description.trim(),
      );

      formData.append(
        "age",
        form.age,
      );

      formData.append(
        "category",
        form.category,
      );

      formData.append(
        "workType",
        form.workType,
      );

      /*
      |--------------------------------------------------------------------------
      | LOCATION
      |--------------------------------------------------------------------------
      */

      formData.append(
        "location",
        JSON.stringify({
          country: form.country,
          state: form.state,
          city: form.city,
          area: form.area.trim() || null,
        }),
      );

      /*
      |--------------------------------------------------------------------------
      | PROFILE
      |--------------------------------------------------------------------------
      | Backend expects one "profile" JSON field.
      |--------------------------------------------------------------------------
      */

      formData.append(
        "profile",
        JSON.stringify({
          ethnicity: form.ethnicity.trim(),
          nationality: form.nationality.trim(),
          hair: form.hair.trim(),
          breast: form.breast.trim(),
          bodyType: form.bodyType.trim(),
          appearance: form.appearance.trim(),
          profileType: form.profileType.trim(),
        }),
      );

      /*
      |--------------------------------------------------------------------------
      | LISTING DETAILS
      |--------------------------------------------------------------------------
      */

      formData.append(
        "services",
        JSON.stringify(
          parseList(form.services),
        ),
      );

      formData.append(
        "attentionTo",
        JSON.stringify(
          parseList(form.attentionTo),
        ),
      );

      formData.append(
        "placeOfService",
        JSON.stringify(
          parseList(form.placeOfService),
        ),
      );

      /*
      |--------------------------------------------------------------------------
      | CONTACT
      |--------------------------------------------------------------------------
      */

      formData.append(
        "contact",
        JSON.stringify({
          phone: form.phone.trim(),
          whatsapp: form.whatsapp.trim(),
          telegram: form.telegram.trim(),
          arattai: form.arattai.trim(),
        }),
      );

      /*
      |--------------------------------------------------------------------------
      | IMAGES
      |--------------------------------------------------------------------------
      | IMPORTANT:
      | Backend multer field name must be exactly "images".
      |--------------------------------------------------------------------------
      */

      images.forEach((image) => {
        formData.append(
          "images",
          image,
          image.name,
        );
      });

      /*
      |--------------------------------------------------------------------------
      | CREATE AD
      |--------------------------------------------------------------------------
      */

      await createAd(formData);

      navigate("/my-ads");
    } catch (error) {
      console.error(
        "Create ad error:",
        error,
      );

      setError(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to create ad. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | RENDER
  |--------------------------------------------------------------------------
  */

  return (
    <div className="min-h-screen bg-black text-white">
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        {/* BACK */}

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* HEADER */}

        <div className="mb-8">
          <h1 className="text-2xl font-bold">
            Create Advertisement
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            Add your listing details below.
          </p>
        </div>

        {/* ERROR */}

        {error && (
          <div className="mb-6 rounded-xl border border-red-900 bg-red-950/40 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          {/* ================================================================
              BASIC INFORMATION
          ================================================================= */}

          <section className={sectionClass}>
            <h2 className="mb-6 text-lg font-semibold">
              Basic Information
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              {/* TITLE */}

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

              {/* DESCRIPTION */}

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
                  value={form.description}
                  onChange={handleChange}
                  rows={5}
                  className={inputClass}
                  disabled={saving}
                />
              </div>

              {/* AGE */}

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

              <SelectField
                label="Category"
                name="category"
                value={form.category}
                options={categories}
                onChange={handleChange}
                disabled={saving}
              />

              {/* WORK TYPE */}

              <SelectField
                label="Work Type"
                name="workType"
                value={form.workType}
                options={workTypes}
                onChange={handleChange}
                disabled={saving}
              />
            </div>
          </section>

          {/* ================================================================
              LOCATION
          ================================================================= */}

          <section className={sectionClass}>
            <div className="mb-6">
              <div className="flex items-center gap-2">
                <MapPin size={19} />

                <h2 className="text-lg font-semibold">
                  Location
                </h2>
              </div>

              <p className="mt-1 text-xs text-zinc-500">
                Search any city, area, state or country
                and select a location from the suggestions.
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

              {form.country &&
                form.state &&
                form.city && (
                  <div className="grid gap-5 sm:grid-cols-3">
                    {/* COUNTRY */}

                    <div>
                      <label className={labelClass}>
                        Country
                      </label>

                      <input
                        value={form.country}
                        readOnly
                        className={`${inputClass} text-zinc-400`}
                      />
                    </div>

                    {/* STATE */}

                    <div>
                      <label className={labelClass}>
                        State
                      </label>

                      <input
                        value={form.state}
                        readOnly
                        className={`${inputClass} text-zinc-400`}
                      />
                    </div>

                    {/* CITY */}

                    <div>
                      <label className={labelClass}>
                        City
                      </label>

                      <input
                        value={form.city}
                        readOnly
                        className={`${inputClass} text-zinc-400`}
                      />
                    </div>
                  </div>
                )}

              {/* AREA */}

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

          {/* ================================================================
              PROFILE DETAILS
          ================================================================= */}

          <section className={sectionClass}>
            <h2 className="mb-6 text-lg font-semibold">
              Profile Details
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              {/* ETHNICITY */}

              <SelectField
                label="Ethnicity"
                name="ethnicity"
                value={form.ethnicity}
                options={ethnicityOptions}
                onChange={handleChange}
                disabled={saving}
              />

              {/* NATIONALITY */}

              <SelectField
                label="Nationality"
                name="nationality"
                value={form.nationality}
                options={nationalityOptions}
                onChange={handleChange}
                disabled={saving}
              />

              {/* HAIR */}

              <SelectField
                label="Hair"
                name="hair"
                value={form.hair}
                options={hairTypes}
                onChange={handleChange}
                disabled={saving}
              />

              {/* BREAST */}

              <SelectField
                label="Breast"
                name="breast"
                value={form.breast}
                options={breastTypes}
                onChange={handleChange}
                disabled={saving}
              />

              {/* BODY TYPE */}

              <SelectField
                label="Body Type"
                name="bodyType"
                value={form.bodyType}
                options={bodyTypes}
                onChange={handleChange}
                disabled={saving}
              />

              {/* APPEARANCE */}

              <SelectField
                label="Appearance"
                name="appearance"
                value={form.appearance}
                options={appearanceOptions}
                onChange={handleChange}
                disabled={saving}
              />

              {/* PROFILE TYPE */}

              <SelectField
                label="Profile Type"
                name="profileType"
                value={form.profileType}
                options={profileTypes}
                onChange={handleChange}
                disabled={saving}
              />
            </div>
          </section>

          {/* ================================================================
              LISTING DETAILS
          ================================================================= */}

          <section className={sectionClass}>
            <h2 className="mb-6 text-lg font-semibold">
              Listing Details
            </h2>

            <div className="grid gap-5 sm:grid-cols-3">
              {/* SERVICES */}

              <MultiSelectDropdown
                id="services"
                label="Services"
                value={form.services}
                options={serviceOptions}
                open={
                  openMultiDropdown === "services"
                }
                onOpen={() =>
                  setOpenMultiDropdown(
                    (previous) =>
                      previous === "services"
                        ? null
                        : "services",
                  )
                }
                onToggle={(value) =>
                  toggleMultiValue(
                    "services",
                    value,
                  )
                }
              />

              {/* ATTENTION TO */}

              <MultiSelectDropdown
                id="attentionTo"
                label="Attention To"
                value={form.attentionTo}
                options={attentionOptions}
                open={
                  openMultiDropdown ===
                  "attentionTo"
                }
                onOpen={() =>
                  setOpenMultiDropdown(
                    (previous) =>
                      previous ===
                      "attentionTo"
                        ? null
                        : "attentionTo",
                  )
                }
                onToggle={(value) =>
                  toggleMultiValue(
                    "attentionTo",
                    value,
                  )
                }
              />

              {/* PLACE OF SERVICE */}

              <MultiSelectDropdown
                id="placeOfService"
                label="Place Of Service"
                value={form.placeOfService}
                options={placeOfServiceOptions}
                open={
                  openMultiDropdown ===
                  "placeOfService"
                }
                onOpen={() =>
                  setOpenMultiDropdown(
                    (previous) =>
                      previous ===
                      "placeOfService"
                        ? null
                        : "placeOfService",
                  )
                }
                onToggle={(value) =>
                  toggleMultiValue(
                    "placeOfService",
                    value,
                  )
                }
              />
            </div>
          </section>

          {/* ================================================================
              CONTACT
          ================================================================= */}

          <section className={sectionClass}>
            <h2 className="mb-6 text-lg font-semibold">
              Contact
            </h2>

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

            <p className="mt-3 text-xs text-zinc-500">
              At least one contact method is required.
            </p>
          </section>

          {/* ================================================================
              IMAGES
          ================================================================= */}

          <section className={sectionClass}>
            <h2 className="mb-6 text-lg font-semibold">
              Images
            </h2>

            <ImageUploader
              images={images}
              onAdd={handleImageAdd}
              onRemove={handleImageRemove}
            />
          </section>

          {/* ================================================================
              SUBMIT
          ================================================================= */}

          <div className="flex justify-end">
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

/*
|--------------------------------------------------------------------------
| SELECT FIELD
|--------------------------------------------------------------------------
| Same style/behavior as Edit Ad.
|--------------------------------------------------------------------------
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

        {options.map((option) => (
          <option
            key={option}
            value={option}
          >
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

/*
|--------------------------------------------------------------------------
| CONTACT INPUT
|--------------------------------------------------------------------------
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
|--------------------------------------------------------------------------
| MULTI SELECT DROPDOWN
|--------------------------------------------------------------------------
| Same UX as Edit Ad:
| - chips
| - X remove
| - checkbox
| - check icon
| - chevron
| - animated dropdown
| - outside click support
|--------------------------------------------------------------------------
*/

const MultiSelectDropdown = ({
  id,
  label,
  value,
  options,
  open,
  onOpen,
  onToggle,
}) => {
  const selected = parseList(value);

  const removeValue = (event, option) => {
    event.stopPropagation();
    onToggle(option);
  };

  return (
    <div
      className="relative"
      data-multi-dropdown
    >
      <label className="mb-2 block text-sm font-medium text-zinc-300">
        {label}
      </label>

      {/* DROPDOWN BUTTON */}

      <button
        type="button"
        onClick={onOpen}
        className="flex min-h-[50px] w-full items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-left text-sm text-white outline-none transition hover:border-zinc-700 focus:border-zinc-500"
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <div className="flex min-w-0 flex-1 flex-wrap gap-2">
          {selected.length === 0 ? (
            <span className="text-zinc-500">
              Select {label}
            </span>
          ) : (
            selected.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-200"
              >
                <span>{item}</span>

                <span
                  role="button"
                  tabIndex={0}
                  onClick={(event) =>
                    removeValue(
                      event,
                      item,
                    )
                  }
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" ||
                      event.key === " "
                    ) {
                      removeValue(
                        event,
                        item,
                      );
                    }
                  }}
                  className="cursor-pointer text-zinc-500 transition hover:text-white"
                  aria-label={`Remove ${item}`}
                >
                  <X size={13} />
                </span>
              </span>
            ))
          )}
        </div>

        <ChevronDown
          size={18}
          className={`shrink-0 text-zinc-500 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* DROPDOWN */}

      {open && (
        <div
          className="absolute left-0 right-0 z-50 mt-2 max-h-72 overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-950 p-2 shadow-2xl"
          role="listbox"
          aria-label={label}
        >
          {options.map((option) => {
            const checked =
              selected.includes(option);

            return (
              <button
                key={option}
                type="button"
                onClick={() =>
                  onToggle(option)
                }
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-zinc-300 transition hover:bg-zinc-900"
                role="option"
                aria-selected={checked}
              >
                {/* CHECKBOX */}

                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                    checked
                      ? "border-white bg-white text-black"
                      : "border-zinc-700 bg-zinc-950"
                  }`}
                >
                  {checked && (
                    <Check size={14} strokeWidth={3} />
                  )}
                </span>

                <span
                  className={
                    checked
                      ? "text-white"
                      : "text-zinc-300"
                  }
                >
                  {option}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CreateAd;

