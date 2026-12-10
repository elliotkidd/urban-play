import { create } from "zustand";
import { ColorSchemeFragment } from "@/lib/sanity/queries/fragments";

interface ColorSchemeStore {
  // Null until a section sets it, so the navbar starts in its default scheme
  colorScheme: ColorSchemeFragment | null;
  setColorScheme: (colorScheme: ColorSchemeFragment) => void;
}

const useStore = create<ColorSchemeStore>((set) => ({
  colorScheme: null,
  setColorScheme: (colorScheme: ColorSchemeFragment) => set({ colorScheme }),
}));

export default useStore;
