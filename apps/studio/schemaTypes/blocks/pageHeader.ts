import { Crown } from "lucide-react";
import { defineField, defineType } from "sanity";

import { GROUP, SECTION_GROUPS } from "../../utils/constant";
import {
  colorPickerField,
  headingLevelField,
  imageField,
  marginSettingsFields,
  richTextField,
  vimeoField,
} from "../common";
import { blocksToText } from "../../utils/blocksToText";

export const pageHeader = defineType({
  name: "pageHeader",
  title: "Page Header",
  icon: Crown,
  type: "object",
  groups: SECTION_GROUPS,
  fields: [
    colorPickerField,
    defineField({
      name: "title",
      type: "string",
      title: "Title",
      group: GROUP.MAIN_CONTENT,
    }),
    defineField({
      ...headingLevelField,
      group: GROUP.MAIN_CONTENT,
    }),
    defineField({
      ...richTextField,
      group: GROUP.MAIN_CONTENT,
    }),
    defineField({
      name: "mediaType",
      type: "string",
      title: "Media Type",
      group: GROUP.MAIN_CONTENT,
      initialValue: "image",
      options: {
        list: [
          { title: "Image", value: "image" },
          { title: "Video", value: "video" },
        ],
      },
    }),
    defineField({
      ...imageField,
      hidden: ({ parent }) => parent?.mediaType !== "image",
    }),
    defineField({
      name: "video",
      type: "file",
      title: "Video",
      group: GROUP.MAIN_CONTENT,
      deprecated: {
        reason: "Please use vimeo URL instead",
      },
      hidden: ({ parent }) => parent?.mediaType !== "video",
      options: {
        accept: "video/*",
      },
    }),
    defineField({
      ...vimeoField,
      hidden: ({ parent }) => parent?.mediaType !== "video",
    }),
    ...marginSettingsFields,
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "richText",
      media: "image",
    },
    prepare: ({ title, subtitle, media }) => ({
      title,
      media,
      subtitle: `Page Header - ${blocksToText(subtitle)}`,
    }),
  },
});
