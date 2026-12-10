import type { ImageType } from "@/lib/sanity/queries/fragments";

// The image's shape after any crop set in the Studio
export function getCroppedAspectRatio({ aspectRatio, crop }: ImageType) {
  if (!crop) return aspectRatio;

  return (
    (aspectRatio * (1 - crop.left - crop.right)) / (1 - crop.top - crop.bottom)
  );
}

// Keeps the Studio hotspot in view when the page trims an image to fill a box.
// The URL's rect is the part of the image being shown, as "left,top,width,height".
export function getHotspotPosition(
  { hotspot, width, height }: ImageType,
  url: string,
) {
  if (!hotspot) return undefined;

  const rect = new URL(url).searchParams.get("rect");
  const [left, top, rectWidth, rectHeight] = rect
    ? rect.split(",").map(Number)
    : [0, 0, width, height];

  const toPercent = (value: number) =>
    `${Math.round(Math.min(Math.max(value, 0), 1) * 100)}%`;

  return `${toPercent((hotspot.x * width - left) / rectWidth)} ${toPercent((hotspot.y * height - top) / rectHeight)}`;
}
