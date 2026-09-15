import { ImagePlus, X } from "lucide-react";

const ImageUploader = ({
  images,
  onAdd,
  onRemove,
  maxImages = 5,
}) => {
  return (
    <section className="rounded-2xl border border-white/10 bg-[#111114] p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">
            Photos
          </h3>

          <p className="mt-1 text-sm text-zinc-500">
            Add up to {maxImages} images. Maximum
            5MB each.
          </p>
        </div>

        <span className="text-sm text-zinc-500">
          {images.length}/{maxImages}
        </span>
      </div>

      <input
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        multiple
        onChange={onAdd}
        className="hidden"
        id="ad-image-upload"
      />

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
        {images.map((image, index) => {
          const previewUrl =
            URL.createObjectURL(image);

          return (
            <div
              key={`${image.name}-${image.lastModified}-${index}`}
              className="group relative aspect-square overflow-hidden rounded-xl border border-white/10 bg-black"
            >
              <img
                src={previewUrl}
                alt={`Preview ${index + 1}`}
                className="h-full w-full object-cover"
                onLoad={() =>
                  URL.revokeObjectURL(
                    previewUrl,
                  )
                }
              />

              <button
                type="button"
                onClick={() =>
                  onRemove(index)
                }
                className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white opacity-0 transition group-hover:opacity-100"
                aria-label={`Remove image ${index + 1}`}
              >
                <X size={16} />
              </button>

              {index === 0 && (
                <span className="absolute bottom-2 left-2 rounded-md bg-black/70 px-2 py-1 text-[10px] font-medium">
                  Main photo
                </span>
              )}
            </div>
          );
        })}

        {images.length < maxImages && (
          <label
            htmlFor="ad-image-upload"
            className="flex aspect-square cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-[#09090b] text-zinc-500 transition hover:border-white/30 hover:text-white"
          >
            <ImagePlus size={24} />

            <span className="mt-2 text-xs">
              Add photos
            </span>
          </label>
        )}
      </div>
    </section>
  );
};

export default ImageUploader;
