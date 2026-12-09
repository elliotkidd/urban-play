import { useEffect, useState } from "react";
import {
  type DocumentBadgeDescription,
  type DocumentBadgeProps,
  useDocumentStore,
} from "sanity";

// The page picked in the published Global Settings, which is what the live
// site shows. Undefined while loading, null when none is picked.
function usePickedHomePageId() {
  const documentStore = useDocumentStore();
  const [homePageId, setHomePageId] = useState<string | null>();

  useEffect(() => {
    const subscription = documentStore
      .listenQuery(
        {
          fetch: `*[_id == "settings"][0].homePage._ref`,
          listen: `*[_id == "settings"]`,
        },
        {},
        {},
      )
      .subscribe((id: string | null) => setHomePageId(id ?? null));
    return () => subscription.unsubscribe();
  }, [documentStore]);

  return homePageId;
}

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
