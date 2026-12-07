/**
 * Displays optimized culinary and lounge photography with explicit dimensions to prevent CLS.
 */
export default function CulinaryVisual({ image, title }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#FFF3E6]">
      <img
        src={image}
        alt={title}
        width={960}
        height={720}
        decoding="async"
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1A18]/50 via-transparent to-transparent" />
    </div>
  );
}
