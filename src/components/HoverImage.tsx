import Image from "next/image";

type HoverImageProps = {
  src: string;
  alt: string;
  hoverText: string;
  className?: string;
  sizes?: string;
};

export function HoverImage({
  src,
  alt,
  hoverText,
  className = "aspect-[4/3]",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
}: HoverImageProps) {
  return (
    <figure
      className={`group relative overflow-hidden bg-brand-light ${className}`}
      tabIndex={0}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover transition duration-500 group-hover:scale-105 group-focus-within:scale-105"
        sizes={sizes}
      />
      <figcaption className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-brand-dark/90 via-brand-dark/45 to-transparent p-4 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
        <span className="text-sm font-medium leading-snug text-white md:text-[0.95rem]">
          {hoverText}
        </span>
      </figcaption>
    </figure>
  );
}
