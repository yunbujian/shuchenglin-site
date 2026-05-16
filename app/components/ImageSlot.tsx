/**
 * Image slot. fit="contain" shows the whole image (default for posters);
 * fit="cover" fills the container (default for screenshots inside frames).
 */
export default function ImageSlot({
  slot,
  src,
  label,
  className = "",
  dark = false,
  fit = "contain",
}: {
  slot: string;
  src?: string;
  label?: string;
  className?: string;
  dark?: boolean;
  fit?: "contain" | "cover";
}) {
  const resolvedSrc = src?.startsWith("/") ? `.${src}` : src;

  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={resolvedSrc}
        alt={label || slot}
        className={
          "w-full h-full " +
          (fit === "cover" ? "object-cover " : "object-contain ") +
          className
        }
      />
    );
  }
  return (
    <div
      className={
        "w-full h-full flex flex-col items-center justify-center text-center px-4 " +
        (dark
          ? "bg-ink text-paper "
          : "bg-paper-deep text-ink/75 ") +
        className
      }
    >
      <div className="mono-tag opacity-80 mb-2">image-slot</div>
      <div className="serif text-lg leading-tight mb-1">{label || slot}</div>
      <div className="mono-tag opacity-60 text-[10px]">/public/{slot}</div>
    </div>
  );
}
