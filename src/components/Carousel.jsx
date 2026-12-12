import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function ArrowButton({ onClick, label, className = "", children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`absolute top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white backdrop-blur-sm transition-colors hover:bg-purple-500/80 cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}

// Swipeable image carousel: native horizontal scroll-snap plus arrow buttons
// and dots. Wraps around at both ends.
export default function Carousel({ images, label }) {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);

  function goTo(i) {
    const track = trackRef.current;
    const next = (i + images.length) % images.length;
    track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
  }

  function handleScroll() {
    const track = trackRef.current;
    setIndex(Math.round(track.scrollLeft / track.clientWidth));
  }

  return (
    <div
      className="overflow-hidden rounded-xl border border-white/10 bg-black"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div className="relative">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((image, i) => (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              loading="lazy"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${images.length}`}
              className="aspect-video w-full shrink-0 snap-center object-cover"
            />
          ))}
        </div>

        {images.length > 1 && (
          <>
            <ArrowButton
              onClick={() => goTo(index - 1)}
              label="Previous photo"
              className="left-3"
            >
              <ChevronLeft size={20} />
            </ArrowButton>
            <ArrowButton
              onClick={() => goTo(index + 1)}
              label="Next photo"
              className="right-3"
            >
              <ChevronRight size={20} />
            </ArrowButton>
          </>
        )}
      </div>

      {/* The dots sit below the photo, not on it, so they never cover part of
          it, such as an event photographer's watermark. */}
      {images.length > 1 && (
        <div className="flex justify-center gap-2 py-3">
          {images.map((image, i) => (
            <button
              key={image.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === index
                  ? "w-6 bg-purple-400"
                  : "w-2 bg-white/50 hover:bg-white"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
