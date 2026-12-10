import type { SanityImageSource } from "@sanity/asset-utils";
import createImageUrlBuilder from "@sanity/image-url";
import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId, studioUrl } from "./api";

// Previews hide extra characters in text so editors can click to edit it. That
// breaks settings the code compares to exact words, like "md", so these are left
// alone. Add any new layout setting here.
const LAYOUT_SETTINGS = new Set([
  "paddingTopMobile",
  "paddingBottomMobile",
  "paddingTopDesktop",
  "paddingBottomDesktop",
  "columnRatio",
  "gap",
  "aspectRatio",
  "annotationDirection",
]);

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: process.env.NODE_ENV === "production",
  perspective: "published",
  stega: {
    studioUrl,
    enabled: process.env.NEXT_PUBLIC_VERCEL_ENV === "preview",
    filter: (props) =>
      !LAYOUT_SETTINGS.has(String(props.sourcePath.at(-1))) &&
      props.filterDefault(props),
  },
});

export const imageBuilder = createImageUrlBuilder({
  projectId: projectId,
  dataset: dataset,
});

export const urlFor = (source: SanityImageSource) =>
  imageBuilder.image(source).auto("format").fit("max").format("webp");
