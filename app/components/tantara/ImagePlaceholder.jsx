import Image from "next/image";

const TONE_MAP = {
  taupe: "bg-[#E2D7CA] text-[#4A3029]/45",
  rust: "bg-[#D9C7B8] text-[#4A3029]/50",
  wine: "bg-[#D4C3BC] text-[#4A3029]/50",
  ivory: "bg-[#E7DDD0] text-[#4A3029]/45",
  dark: "bg-[#3C251F] text-[#EAE2D7]/40",
};

/**
 * Replaceable editorial image container.
 * Pass `src` later when final campaign photography is ready;
 * until then it renders a tonal architectural placeholder.
 */
export default function ImagePlaceholder({
  src = "",
  alt = "TANTARA editorial imagery",
  label = "IMAGE PLACEHOLDER",
  tone = "taupe",
  className = "",
  imgClassName = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}) {
  const toneClasses = TONE_MAP[tone] || TONE_MAP.taupe;

  if (src) {
    return (
      <div className={`relative overflow-hidden ${toneClasses} ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={`object-cover object-center ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden ${toneClasses} ${className}`}
    >
      {/* Subtle tonal architectural planes so placeholders feel editorial */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            tone === "dark"
              ? "radial-gradient(circle at 72% 35%, rgba(166, 94, 67, 0.28), transparent 62%), linear-gradient(180deg, rgba(74, 48, 41, 0.1) 0%, rgba(42, 24, 20, 0.55) 100%)"
              : tone === "wine"
                ? "radial-gradient(circle at 65% 30%, rgba(118, 47, 53, 0.14), transparent 60%), linear-gradient(180deg, rgba(234, 226, 215, 0.15) 0%, rgba(74, 48, 41, 0.08) 100%)"
                : tone === "rust"
                  ? "radial-gradient(circle at 68% 32%, rgba(166, 94, 67, 0.16), transparent 60%), linear-gradient(180deg, rgba(234, 226, 215, 0.15) 0%, rgba(128, 110, 96, 0.1) 100%)"
                  : "linear-gradient(180deg, rgba(234, 226, 215, 0.25) 0%, rgba(128, 110, 96, 0.08) 100%)",
        }}
      />

      {/* Minimal hairline frame inside placeholder */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-current/15"
      />

      {/* Discreet editorial spec label */}
      <span className="pointer-events-none absolute right-6 top-6 font-sans text-[10px] tracking-[2px] uppercase opacity-65">
        {label}
      </span>
    </div>
  );
}
