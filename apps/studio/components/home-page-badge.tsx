import type { DocumentBadgeDescription, DocumentBadgeProps } from "sanity";

import { usePickedHomePageId } from "./use-picked-home-page-id";

export function HomePageBadge({
  id,
  type,
}: DocumentBadgeProps): DocumentBadgeDescription | null {
  const homePageId = usePickedHomePageId();

  if (type === "page" && homePageId === id) {
    return {
      label: "Home Page",
      color: "success",
      title:
        "This page is shown as the homepage. Change it in Global Settings.",
    };
  }

  return null;
}
