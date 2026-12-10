import { createElement } from "react";
import { defineField, defineType } from "sanity";

import { PagePreviewMedia } from "../../components/page-preview-media";
import { GROUP, GROUPS } from "../../utils/constant";
import { ogFields } from "../../utils/og-fields";
import { seoFields } from "../../utils/seo-fields";
import { pageBuilderField, slugField } from "../common";

export const page = defineType({
  name: "page",
  title: "Page",
  type: "document",
  groups: GROUPS,
  fields: [
    defineField({
      name: "title",
      type: "string",
      title: "Title",
      group: GROUP.MAIN_CONTENT,
    }),
    slugField,
    pageBuilderField,
    ...seoFields,
    ...ogFields,
  ],
  preview: {
    select: {
      id: "_id",
      title: "title",
      slug: "slug.current",
      image: "seoImage",
    },
    prepare: ({ id, title, slug, image }) => ({
      title,
      subtitle: slug,
      // Marks the page picked as the homepage
      media: createElement(PagePreviewMedia, { id, image }),
    }),
  },
});
