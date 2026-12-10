import { stegaClean } from "@sanity/client/stega";

// Keep in step with apps/studio/utils/heading-level.ts, where editors pick them
export const HEADING_LEVELS = ["h1", "h2", "h3", "h4"] as const;
export type HeadingLevel = (typeof HEADING_LEVELS)[number];

const isHeadingLevel = (value: unknown): value is HeadingLevel =>
  HEADING_LEVELS.includes(value as HeadingLevel);

// Titles are H2 until an editor picks another level
export function getHeadingLevel(headingLevel?: string | null): HeadingLevel {
  // Live previews hide extra characters in the value
  const level = stegaClean(headingLevel);
  return isHeadingLevel(level) ? level : "h2";
}

type Section = {
  title?: unknown;
  headingLevel?: string | null;
  sectionHeader?: { title?: unknown; headingLevel?: string | null } | null;
};

// Whether a section already shows its title as an H1, so the page doesn't
// need a hidden one
export function hasH1Title(sections: Section[] | null | undefined) {
  return (sections ?? []).some((section) => {
    const { title, headingLevel } = section.sectionHeader ?? section;
    return Boolean(title) && getHeadingLevel(headingLevel) === "h1";
  });
}
