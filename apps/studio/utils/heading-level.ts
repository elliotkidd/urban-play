// Keep in step with apps/web/src/lib/heading-level.ts, which renders them
export const HEADING_LEVELS = ["h1", "h2", "h3", "h4"] as const;

type Section = {
  title?: unknown;
  headingLevel?: string;
  sectionHeader?: { title?: unknown; headingLevel?: string };
};

// How many sections show their title as an H1
export function countH1Titles(sections: Section[] | undefined) {
  return (sections ?? []).filter((section) => {
    const { title, headingLevel } = section.sectionHeader ?? section;
    return Boolean(title) && headingLevel === "h1";
  }).length;
}
