import type { ComponentProps } from "react";

export type PictureProps = Omit<ComponentProps<"img">, "src" | "srcSet"> & {
  src: string;
  /** Pixel widths of the AVIF copies. They sit beside the original, named like `photo-370.avif`. */
  widths: readonly number[];
  /** How wide the image displays, so the browser can pick the right copy. */
  sizes: string;
};

/**
 * Serves AVIF copies of an image, and the original to browsers that can't show AVIF.
 * Only the `img` takes part in layout: browsers don't hide `source` themselves, so in a flex or
 * grid parent it would take a gap or a cell.
 */
export function Picture({ src, widths, sizes, ...img }: PictureProps) {
  const base = src.replace(/\.\w+$/, "");
  return (
    <picture className="contents">
      <source
        className="hidden"
        type="image/avif"
        srcSet={widths.map((width) => `${base}-${width}.avif ${width}w`).join(", ")}
        sizes={sizes}
      />
      <img {...img} src={src} />
    </picture>
  );
}
