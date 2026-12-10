import { DocumentIcon, HomeIcon } from "@sanity/icons";
import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { type CSSProperties, useMemo } from "react";
import { getPublishedId, useClient } from "sanity";

import { usePickedHomePageId } from "./use-picked-home-page-id";

// Same colours as the green "Home Page" badge on the open document
const HOME_PAGE_TILE_STYLE = {
  position: "absolute",
  inset: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "var(--card-badge-positive-bg-color)",
  "--card-icon-color": "var(--card-badge-positive-fg-color)",
} as CSSProperties;

type PagePreviewMediaProps = {
  id?: string;
  image?: SanityImageSource & { asset?: unknown };
};

// The thumbnail in page lists. The page picked as the homepage gets a green
// home tile so it stands out; other pages show their SEO image, or the usual
// document icon if they don't have one.
export function PagePreviewMedia({ id, image }: PagePreviewMediaProps) {
  const homePageId = usePickedHomePageId();
  const client = useClient({ apiVersion: "2025-02-19" });
  const imageUrl = useMemo(
    () =>
      image?.asset
        ? imageUrlBuilder(client)
            .image(image)
            .width(80)
            .height(80)
            .fit("crop")
            .url()
        : undefined,
    [client, image],
  );

  if (id && homePageId === getPublishedId(id)) {
    return (
      <span title="Home Page" style={HOME_PAGE_TILE_STYLE}>
        <HomeIcon aria-label="Home Page" />
      </span>
    );
  }

  if (imageUrl) {
    return <img src={imageUrl} alt="" />;
  }

  return <DocumentIcon />;
}
