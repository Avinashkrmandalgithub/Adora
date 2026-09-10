import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const AdGallery = ({ images = [], title = "", promotion }) => {
  const [activeImage, setActiveImage] = useState(0);

  const nextImage = () => {
    if (!images.length) return;

    setActiveImage((current) =>
      current === images.length - 1 ? 0 : current + 1,
    );
  };

  const previousImage = () => {
    if (!images.length) return;

    setActiveImage((current) =>
      current === 0 ? images.length - 1 : current - 1,
    );
  };

  const currentImage = images[activeImage]?.url;

  return (
    <div>
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
        <div className="aspect-[4/3]">
          {currentImage ? (
            <img
              src={currentImage}
              alt={title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-white/30">
              No image available
            </div>
          )}
        </div>

        {promotion && (
          <span className="absolute left-4 top-4 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-black">
            {promotion}
          </span>
        )}

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={previousImage}
              className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 backdrop-blur transition hover:bg-black/80"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={nextImage}
              className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 backdrop-blur transition hover:bg-black/80"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-2">
          {images.map((image, index) => (
            <button
              key={image._id || image.publicId || index}
              type="button"
              onClick={() => setActiveImage(index)}
              className={`aspect-square overflow-hidden rounded-xl border ${
                activeImage === index ? "border-white" : "border-white/10"
              }`}
            >
              <img
                src={image.url}
                alt={`${title} ${index + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdGallery;
