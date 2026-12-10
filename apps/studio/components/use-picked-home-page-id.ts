import { useCallback, useSyncExternalStore } from "react";
import { type DocumentStore, useDocumentStore } from "sanity";

type PickedHomePageStore = {
  // Undefined while loading, null when no page is picked
  homePageId: string | null | undefined;
  listeners: Set<() => void>;
  subscription?: { unsubscribe: () => void };
};

// Every page in a list asks whether it's the homepage, so they share one
// listener rather than opening one each
const stores = new WeakMap<DocumentStore, PickedHomePageStore>();

function getStore(documentStore: DocumentStore) {
  let store = stores.get(documentStore);
  if (!store) {
    store = { homePageId: undefined, listeners: new Set() };
    stores.set(documentStore, store);
  }
  return store;
}

// The page picked in the published Global Settings, which is what the live
// site shows
export function usePickedHomePageId() {
  const documentStore = useDocumentStore();
  const store = getStore(documentStore);

  const subscribe = useCallback(
    (onChange: () => void) => {
      store.listeners.add(onChange);
      store.subscription ??= documentStore
        .listenQuery(
          {
            fetch: `*[_id == "settings"][0].homePage._ref`,
            listen: `*[_id == "settings"]`,
          },
          {},
          {},
        )
        .subscribe((id: string | null) => {
          store.homePageId = id ?? null;
          store.listeners.forEach((listener) => listener());
        });

      return () => {
        store.listeners.delete(onChange);
        if (store.listeners.size === 0) {
          store.subscription?.unsubscribe();
          store.subscription = undefined;
          store.homePageId = undefined;
        }
      };
    },
    [documentStore, store],
  );

  return useSyncExternalStore(subscribe, () => store.homePageId);
}
