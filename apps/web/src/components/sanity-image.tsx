"use client";

import { client } from "@/lib/sanity/client";
import { getHotspotPosition } from "@/lib/sanity/image";
import { ImageType } from "@/lib/sanity/queries/fragments";
import { useNextSanityImage } from "next-sanity-image";
import Image from "next/image";

type Props = {
  src: ImageType;
  className?: string;
  // Fallback only: alt text set on the asset in Studio's Media tool wins
  alt?: string;
  sizes?: string;
  height?: number;
  width?: number;
  style?: React.CSSProperties;
  // Set on the first image on screen (page headers) so it isn't lazy-loaded
  priority?: boolean;
};

export default function SanityImage({
  src,
  className,
  alt,
  sizes,
  height,
  width,
  style,
  priority,
}: Props) {
  const imageProps: any = useNextSanityImage(client, src, {
    imageBuilder: (imageUrlBuilder, options) => {
      return imageUrlBuilder
        .width(width || Math.round(options.croppedImageDimensions.width))
        .height(height || Math.round(options.croppedImageDimensions.height))
        .quality(80);
    },
  });

  if (!imageProps) return null;

  const loader = ({ src, width }: { src: string; width: number }) => {
    return `${src}&w=${width}`;
  };

  return (
    <Image
      {...imageProps}
      loader={loader}
      alt={src?.alt || alt || ""}
      placeholder="blur"
      style={{
        maxWidth: "100%",
        objectPosition: getHotspotPosition(src, imageProps.src),
        ...style,
      }}
      className={className}
      blurDataURL={src?.lqip || undefined}
      sizes={sizes}
      priority={priority}
    />
  );
}
