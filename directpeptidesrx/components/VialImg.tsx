import Image from "next/image";

/**
 * Real Direct Peptides vial render from /public/vials/<slug>.webp.
 * Renders are the shop's current tilted studio renders, ~750x1000 with their own soft floor shadow. Wrap in a sized container; the image fills it with object-contain.
 */
export default function VialImg({
  slug,
  alt,
  className = "",
  priority = false,
  sizes = "(min-width: 1024px) 240px, 40vw",
  imgClassName = "",
}: {
  slug: string;
  alt?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  imgClassName?: string;
}) {
  return (
    <span className={`${/\babsolute\b/.test(className) ? "" : "relative"} block aspect-[12/13] ${className}`}>
      <Image
        src={`/vials/${slug}${slug.endsWith("-tablets") ? ".svg" : ".webp"}`}
        alt={alt ?? `${slug} vial`}
        fill
        priority={priority}
        sizes={sizes}
        className={`object-contain ${imgClassName}`}
        draggable={false}
      />
    </span>
  );
}
