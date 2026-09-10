import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ImagePlus, Upload, X } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

const categories = [
  "Electronics",
  "Vehicles",
  "Jobs",
  "Services",
  "Property",
  "Fashion",
  "Home & Garden",
  "Education",
  "Other",
];

const EditAd = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    country: "",
    state: "",
    city: "",
    whatsapp: "",
    telegram: "",
  });

  const [existingImages, setExistingImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchAd = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(`/ads/${id}`);
      const ad = response.data?.data;

      if (!ad) {
        setError("Ad not found.");
        return;
      }

      setForm({
        title: ad.title || "",
        description: ad.description || "",
        category: ad.category || "",
        country: ad.location?.country || "",
        state: ad.location?.state || "",
        city: ad.location?.city || "",
        whatsapp: ad.contact?.whatsapp || "",
        telegram: ad.contact?.telegram || "",
      });

      setExistingImages(ad.images || []);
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

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImages = (e) => {
    const selectedFiles = Array.from(e.target.files || []);

    setError("");

    const totalImages =
      existingImages.length + newImages.length + selectedFiles.length;

    if (totalImages > 5) {
      setError("You can have a maximum of 5 images.");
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

    setNewImages((prev) => [...prev, ...selectedFiles]);

    const urls = selectedFiles.map((file) => URL.createObjectURL(file));

    setPreviewUrls((prev) => [...prev, ...urls]);

    e.target.value = "";
  };

  const removeExistingImage = (publicId) => {
    setExistingImages((prev) =>
      prev.filter((image) => image.publicId !== publicId),
    );
  };

  const removeNewImage = (index) => {
    URL.revokeObjectURL(previewUrls[index]);

    setNewImages((prev) => prev.filter((_, i) => i !== index));

    setPreviewUrls((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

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

    const totalImages = existingImages.length + newImages.length;

    if (totalImages === 0) {
      setError("Please keep at least one image.");
      return;
    }

    try {
      setSaving(true);

      const formData = new FormData();

      formData.append("title", form.title.trim());
      formData.append("description", form.description.trim());
      formData.append("category", form.category);

      formData.append(
        "location",
        JSON.stringify({
          country: form.country.trim(),
          state: form.state.trim(),
          city: form.city.trim(),
        }),
      );

      formData.append(
        "contact",
        JSON.stringify({
          whatsapp: form.whatsapp.trim() || null,
          telegram: form.telegram.trim() || null,
        }),
      );

      /*
       * Backend needs the publicIds of images
       * that should be removed.
       */
      const currentPublicIds = existingImages.map((image) => image.publicId);

      // We don't have the original list after removals,
      // so fetch original images from the API response separately.
      const response = await api.get(`/ads/${id}`);
      const originalImages = response.data?.data?.images || [];

      const removeImages = originalImages
        .filter((original) => !currentPublicIds.includes(original.publicId))
        .map((image) => ({
          publicId: image.publicId,
        }));

      formData.append("removeImages", JSON.stringify(removeImages));

      newImages.forEach((image) => {
        formData.append("images", image);
      });

      const updateResponse = await api.put(`/ads/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const updatedAd = updateResponse.data?.data;

      if (updatedAd?._id) {
        navigate(`/ads/${updatedAd._id}`);
      } else {
        navigate("/my-ads");
      }
    } catch (error) {
      console.error("Update ad error:", error);

      setError(error.response?.data?.message || "Unable to update this ad.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#09090b] text-zinc-400">
        Loading ad...
      </div>
    );
  }

  if (error && !form.title) {
    return (
      <div className="min-h-screen bg-[#09090b] px-6 py-10 text-white">
        <div className="mx-auto max-w-4xl">
          <button
            onClick={() => navigate("/my-ads")}
            className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
          >
            <ArrowLeft size={18} />
            Back to My Ads
          </button>

          <div className="mt-10 rounded-2xl border border-red-500/20 bg-red-500/10 p-5 text-red-300">
            {error}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      {/* Header */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center px-6 py-5">
          <button
            onClick={() => navigate("/my-ads")}
            className="flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <h1 className="ml-6 text-xl font-semibold">Edit Ad</h1>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-10">
        <div className="mb-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            Manage listing
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight">
            Edit your advertisement
          </h2>

          <p className="mt-2 text-zinc-400">
            Update your details, contact information or images.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <section className="rounded-2xl border border-white/10 bg-[#111114] p-6">
            <h3 className="mb-5 text-lg font-semibold">Basic information</h3>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm text-zinc-300">
                  Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  maxLength={120}
                  className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-white outline-none placeholder:text-zinc-600 focus:border-white/30"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-zinc-300">
                  Description
                </label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={6}
                  maxLength={5000}
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-white outline-none placeholder:text-zinc-600 focus:border-white/30"
                />

                <div className="mt-1 text-right text-xs text-zinc-600">
                  {form.description.length}/5000
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-zinc-300">
                  Category
                </label>

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-white outline-none focus:border-white/30"
                >
                  <option value="">Select category</option>

                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Location */}
          <section className="rounded-2xl border border-white/10 bg-[#111114] p-6">
            <h3 className="mb-5 text-lg font-semibold">Location</h3>

            <div className="grid gap-5 md:grid-cols-3">
              {[
                ["country", "Country", "India"],
                ["state", "State", "West Bengal"],
                ["city", "City", "Kolkata"],
              ].map(([name, label, placeholder]) => (
                <div key={name}>
                  <label className="mb-2 block text-sm text-zinc-300">
                    {label}
                  </label>

                  <input
                    type="text"
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    placeholder={placeholder}
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-white outline-none placeholder:text-zinc-600 focus:border-white/30"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Contact */}
          <section className="rounded-2xl border border-white/10 bg-[#111114] p-6">
            <h3 className="mb-1 text-lg font-semibold">Contact</h3>

            <p className="mb-5 text-sm text-zinc-500">
              Update how interested people can contact you.
            </p>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-zinc-300">
                  WhatsApp
                </label>

                <input
                  type="text"
                  name="whatsapp"
                  value={form.whatsapp}
                  onChange={handleChange}
                  placeholder="+919876543210"
                  className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-white outline-none placeholder:text-zinc-600 focus:border-white/30"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-zinc-300">
                  Telegram
                </label>

                <input
                  type="text"
                  name="telegram"
                  value={form.telegram}
                  onChange={handleChange}
                  placeholder="@username"
                  className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-white outline-none placeholder:text-zinc-600 focus:border-white/30"
                />
              </div>
            </div>
          </section>

          {/* Images */}
          <section className="rounded-2xl border border-white/10 bg-[#111114] p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">Images</h3>

                <p className="mt-1 text-sm text-zinc-500">
                  Maximum 5 images · 5MB each
                </p>
              </div>

              <span className="text-sm text-zinc-500">
                {existingImages.length + newImages.length}/5
              </span>
            </div>

            {/* Existing Images */}
            {(existingImages.length > 0 || previewUrls.length > 0) && (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
                {existingImages.map((image, index) => (
                  <div
                    key={image.publicId}
                    className="group relative aspect-square overflow-hidden rounded-xl border border-white/10 bg-black"
                  >
                    <img
                      src={image.url}
                      alt={`Existing ${index + 1}`}
                      className="h-full w-full object-cover"
                    />

                    {index === 0 && (
                      <span className="absolute bottom-2 left-2 rounded-md bg-black/70 px-2 py-1 text-[10px] font-medium">
                        COVER
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => removeExistingImage(image.publicId)}
                      className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/75 text-white opacity-0 transition group-hover:opacity-100"
                    >
                      <X size={15} />
                    </button>
                  </div>
                ))}

                {previewUrls.map((url, index) => (
                  <div
                    key={url}
                    className="group relative aspect-square overflow-hidden rounded-xl border border-white/10 bg-black"
                  >
                    <img
                      src={url}
                      alt={`New ${index + 1}`}
                      className="h-full w-full object-cover"
                    />

                    <span className="absolute bottom-2 left-2 rounded-md bg-black/70 px-2 py-1 text-[10px] font-medium">
                      NEW
                    </span>

                    <button
                      type="button"
                      onClick={() => removeNewImage(index)}
                      className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/75 text-white opacity-0 transition group-hover:opacity-100"
                    >
                      <X size={15} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleImages}
              className="hidden"
            />

            {existingImages.length + newImages.length < 5 && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-5 flex w-full flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#09090b] px-6 py-8 text-center transition hover:border-white/30"
              >
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/5">
                  <Upload size={20} className="text-zinc-300" />
                </div>

                <p className="font-medium">Add more images</p>

                <p className="mt-1 text-sm text-zinc-500">PNG, JPG, WEBP</p>
              </button>
            )}
          </section>

          {/* Error */}
          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => navigate("/my-ads")}
              disabled={saving}
              className="rounded-xl border border-white/10 px-6 py-3 font-medium text-zinc-300 transition hover:bg-white/5 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-white px-7 py-3 font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default EditAd;
