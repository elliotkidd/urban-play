import { defineArrayMember, defineType } from "sanity";

import { countH1Titles } from "../../utils/heading-level";
import { pageBuilderBlocks } from "../blocks";

export const pagebuilderBlockTypes = pageBuilderBlocks.map(({ name }) => ({
  type: name,
}));

type Sections = Parameters<typeof countH1Titles>[0];

export const pageBuilder = defineType({
  name: "pageBuilder",
  type: "array",
  of: pagebuilderBlockTypes.map((block) => defineArrayMember(block)),
  // Search engines expect one H1 per page
  validation: (rule) =>
    rule
      .custom((sections, context) => {
        const document = context.document as
          | { _type?: string; header?: NonNullable<Sections>[number] }
          | undefined;
        const h1Count = countH1Titles(sections as Sections);

        if (document?._type === "blog" || document?._type === "footer") {
          return h1Count > 0
            ? document._type === "blog"
              ? "Blog posts already show their title as the H1, so section titles here should be H2 to H4."
              : "The footer is on every page, so its titles should be H2 to H4."
            : true;
        }

        // The projects page header sits outside the page builder
        const headerH1Count = countH1Titles(
          document?.header ? [document.header] : [],
        );
        return h1Count + headerH1Count > 1
          ? "More than one title on this page is H1. Keep H1 for the main title and set the others to H2 to H4."
          : true;
      })
      .warning(),
});
