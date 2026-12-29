import type { ImgHTMLAttributes } from "react";
import { images } from "@/data/images";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet"> & {
  src: string;
  alt: string;
  /** Load immediately; for the first image a visitor sees. */
  eager?: boolean | undefined;
};

/** URL of the WebP copy nearest to `width`, or the original when there is none. */
export function webp(src: string, width: number) {
  const key = src.replace(/^\/media\//, "");
  const widths = images[key]?.slice(2);
  if (!widths?.length) return src;
  const w = widths.find((x) => x >= width) ?? widths[widths.length - 1];
  return `/media/w/${key.replace(/[/.]/g, "_")}-${w}.webp`;
}

/** The hand-set cut of a photo from scripts/crop-images.mjs: 4:5 people, 4:3 scenes, 2:1 logos. */
export function Cut({
  src,
  alt,
  eager,
  className,
}: {
  src: string;
  alt: string;
  eager?: boolean;
  className?: string;
}) {
  const key = src.replace(/^\/media\//, "").replace(/[/.]/g, "_");
  return (
    <img
      src={`/media/crop/${key}.webp`}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={className}
    />
  );
}

/** An image from /media at its own proportions, served as responsive WebP with its size reserved in the layout. */
export function Img({ src, alt, eager, sizes = "100vw", ...rest }: Props) {
  const [width, height, ...widths] = images[src.replace(/^\/media\//, "")] ?? [];
  return (
    <img
      {...rest}
      sizes={sizes}
      srcSet={widths.map((w) => `${webp(src, w)} ${w}w`).join(", ") || undefined}
      src={webp(src, 960)}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
    />
  );
}
