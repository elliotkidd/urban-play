import { defineField } from "sanity";

import { GROUP } from "../utils/constant";
import { HEADING_LEVELS } from "../utils/heading-level";
import { PathnameFieldComponent } from "../components/slug-field-component";
import { createSlug, isUnique } from "../utils/slug";

export const slugField = defineField({
  name: "slug",
  type: "slug",
  title: "URL",
  group: GROUP.MAIN_CONTENT,
  components: {
    field: PathnameFieldComponent,
  },
  options: {
    source: "title",
    slugify: createSlug,
    isUnique,
  },
  validation: (Rule) => Rule.required(),
});

export const richTextField = defineField({
  name: "richText",
  type: "richText",
});

export const buttonsField = defineField({
  name: "buttons",
  type: "array",
  of: [{ type: "button" }],
});

export const pageBuilderField = defineField({
  name: "pageBuilder",
  group: GROUP.MAIN_CONTENT,
  type: "pageBuilder",
});

export const titleField = defineField({
  name: "title",
  type: "string",
  title: "Title",
});

// Which heading a title is for search engines and screen readers. Titles keep
// their designed look whichever level is picked.
export const headingLevelField = defineField({
  name: "headingLevel",
  title: "Heading Level",
  type: "string",
  description:
    "For search engines; it doesn't change how the title looks. Each page should have one H1 for its main title, with H2 to H4 for the titles below it. If none is picked, this title is H2. If no title on the page is H1, the page's name is added as a hidden one.",
  initialValue: "h2",
  options: {
    list: HEADING_LEVELS.map((level) => ({
      title: level.toUpperCase(),
      value: level,
    })),
    layout: "radio",
    direction: "horizontal",
  },
});

export const sectionHeaderField = defineField({
  name: "sectionHeader",
  type: "object",
  group: GROUP.MAIN_CONTENT,
  fields: [titleField, headingLevelField, buttonsField],
});

export const iconField = defineField({
  name: "icon",
  title: "Icon",
  options: {
    storeSvg: true,
    providers: ["fi"],
  },
  type: "iconPicker",
});

export const colorPickerField = defineField({
  name: "colorScheme",
  title: "Color Scheme",
  type: "reference",
  to: [{ type: "colorScheme" }],
  group: GROUP.MAIN_CONTENT,
  validation: (Rule) => Rule.required(),
});

export const annotationField = defineField({
  name: "annotations",
  title: "Annotations",
  type: "array",
  group: GROUP.MAIN_CONTENT,
  of: [
    {
      name: "annotation",
      title: "Annotation",
      type: "object",
      fields: [
        { name: "top", title: "Top", type: "string" },
        { name: "bottom", title: "Bottom", type: "string" },
      ],
      preview: {
        select: {
          title: "top",
          subtitle: "bottom",
        },
        prepare: ({ title, subtitle }) => ({
          title,
          subtitle,
        }),
      },
    },
  ],
});

export const marginSettingsFields = [
  defineField({
    name: "removeMarginTop",
    title: "Remove Margin Top",
    type: "boolean",
    initialValue: false,
    group: GROUP.SETTINGS,
  }),
  defineField({
    name: "removeMarginBottom",
    title: "Remove Margin Bottom",
    type: "boolean",
    initialValue: false,
    group: GROUP.SETTINGS,
  }),
];

export const paddingField = defineField({
  name: "padding",
  title: "Padding",
  type: "string",
  initialValue: "sm",
  options: {
    list: [
      { title: "Small", value: "sm" },
      { title: "Medium", value: "md" },
      { title: "Large", value: "lg" },
    ],
  },
  group: GROUP.SETTINGS,
});

export const hideOnField = defineField({
  name: "hideOn",
  title: "Hide On",
  type: "array",
  of: [{ type: "reference", to: [{ type: "page" }] }],
  group: GROUP.SETTINGS,
});

const roundBottomField = defineField({
  name: "roundBottom",
  title: "Round Bottom on Mobile?",
  type: "boolean",
  initialValue: false,
  group: GROUP.SETTINGS,
});

export const sectionSettings = [
  ...marginSettingsFields,
  defineField({
    name: "paddingTopMobile",
    title: "Padding Top Mobile",
    type: "string",
    initialValue: "sm",
    options: {
      list: [
        { title: "None", value: "none" },
        { title: "X-Small", value: "xs" },
        { title: "Small", value: "sm" },
        { title: "Medium", value: "md" },
        { title: "Large", value: "lg" },
        { title: "X-Large", value: "xl" },
      ],
      layout: "radio",
      direction: "horizontal",
    },
    group: GROUP.SETTINGS,
  }),
  defineField({
    name: "paddingBottomMobile",
    title: "Padding Bottom Mobile",
    type: "string",
    initialValue: "xs",
    options: {
      list: [
        { title: "None", value: "none" },
        { title: "X-Small", value: "xs" },
        { title: "Small", value: "sm" },
        { title: "Medium", value: "md" },
        { title: "Large", value: "lg" },
        { title: "X-Large", value: "xl" },
      ],
      layout: "radio",
      direction: "horizontal",
    },
    group: GROUP.SETTINGS,
  }),
  defineField({
    name: "paddingTopDesktop",
    title: "Padding Top Desktop",
    type: "string",
    initialValue: "md",
    options: {
      list: [
        { title: "None", value: "none" },
        { title: "X-Small", value: "xs" },
        { title: "Small", value: "sm" },
        { title: "Medium", value: "md" },
        { title: "Large", value: "lg" },
        { title: "X-Large", value: "xl" },
      ],
      layout: "radio",
      direction: "horizontal",
    },
    group: GROUP.SETTINGS,
  }),
  defineField({
    name: "paddingBottomDesktop",
    title: "Padding Bottom Desktop",
    type: "string",
    initialValue: "md",
    options: {
      list: [
        { title: "None", value: "none" },
        { title: "X-Small", value: "xs" },
        { title: "Small", value: "sm" },
        { title: "Medium", value: "md" },
        { title: "Large", value: "lg" },
        { title: "X-Large", value: "xl" },
      ],
      layout: "radio",
      direction: "horizontal",
    },
    group: GROUP.SETTINGS,
  }),
  roundBottomField,
  defineField({
    name: "smallWrapper",
    title: "Small Wrapper?",
    type: "boolean",
    initialValue: false,
    group: GROUP.SETTINGS,
  }),
  hideOnField,
];

export const imageField = defineField({
  name: "image",
  title: "Image",
  type: "image",
  group: GROUP.MAIN_CONTENT,
  options: {
    hotspot: true,
  },
});

export const vimeoField = defineField({
  name: "vimeo",
  type: "object",
  title: "Vimeo",
  group: GROUP.MAIN_CONTENT,
  fields: [
    {
      name: "type",
      type: "string",
      title: "URL Type",
      options: {
        list: [
          { title: "Vimeo Page", value: "page" },
          { title: "Vimeo Asset", value: "asset" },
        ],
      },
      initialValue: "page",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "url",
      type: "url",
      title: "URL",
      validation: (Rule) =>
        Rule.uri({
          scheme: ["http", "https"],
          allowRelative: false,
        }).custom((value, context) => {
          if (!value) return true; // Allow empty values

          // Only validate Vimeo page URLs if type is "page"
          const urlType = (context.document as any)?.vimeo?.type;
          if (urlType !== "page") return true;

          const vimeoPageRegex =
            /^(https?:\/\/)?(www\.)?(vimeo\.com\/)(\d{1,10})(\/[a-zA-Z0-9\-_]+)?(\?.*)?$/;
          return (
            vimeoPageRegex.test(value as string) ||
            "Please enter a valid Vimeo page URL"
          );
        }),
    },
  ],
  preview: {
    select: {
      type: "type",
      url: "url",
    },
    prepare: ({ type, url }) => ({
      title: `Vimeo ${type === "page" ? "Page" : "Asset"}`,
      subtitle: url || "No URL provided",
    }),
  },
});

const hideOnDesktopField = defineField({
  name: "hideOnDesktop",
  title: "Hide On Desktop",
  type: "boolean",
  initialValue: false,
  group: GROUP.SETTINGS,
});
const hideOnMobileField = defineField({
  name: "hideOnMobile",
  title: "Hide On Mobile",
  type: "boolean",
  initialValue: false,
  group: GROUP.SETTINGS,
});

export const hideOnFields = [hideOnDesktopField, hideOnMobileField];
