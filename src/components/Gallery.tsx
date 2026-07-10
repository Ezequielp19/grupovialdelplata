import type { GalleryItem } from "@/data/content";
import { HoverImage } from "@/components/HoverImage";

export function Gallery({ items }: { items: GalleryItem[] }) {
  if (!items.length) return null;

  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <HoverImage
          key={item.src + item.caption}
          src={item.src}
          alt={item.caption}
          hoverText={item.caption}
        />
      ))}
    </div>
  );
}
