import { ImageIcon, LinkIcon } from "@sanity/icons";
import { SquareMousePointer, YoutubeIcon } from "lucide-react";
import { defineArrayMember, defineField, defineType } from "sanity";

import { buttonsField } from "../common";

const leadRender = ({ children }: { children: React.ReactNode }) => {
  return <p style={{ fontSize: "1.25rem", fontWeight: "700" }}>{children}</p>;
};

const richTextMembers = [
  defineArrayMember({
    name: "block",
    type: "block",
    styles: [
      { title: "Normal", value: "normal" },
      { title: "Lead", value: "lead", component: leadRender },
      { title: "H2", value: "h2" },
      { title: "H3", value: "h3" },
      { title: "H4", value: "h4" },
      { title: "H5", value: "h5" },
      { title: "H6", value: "h6" },
      { title: "Inline", value: "inline" },
    ],
    lists: [
      { title: "Numbered", value: "number" },
      { title: "Bullet", value: "bullet" },
    ],
    marks: {
      annotations: [
        {
          name: "customLink",
          type: "object",
          title: "Internal/External Link",
          icon: LinkIcon,
          fields: [
            defineField({
              name: "customLink",
              type: "customUrl",
            }),
          ],
        },
      ],
      decorators: [
        { title: "Strong", value: "strong" },
        { title: "Emphasis", value: "em" },
        { title: "Code", value: "code" },
      ],
    },
  }),
  defineArrayMember({
    name: "image",
    title: "Image",
    type: "image",
    icon: ImageIcon,
    options: {
      hotspot: true,
    },
    fields: [
      defineField({
        name: "caption",
        type: "string",
        title: "Caption Text",
      }),
    ],
  }),
  defineArrayMember({
    name: "video",
    type: "object",
    title: "YouTube Video",
    icon: YoutubeIcon,
    fields: [
      defineField({
        name: "url",
        type: "url",
        title: "YouTube Video URL",
      }),
    ],
  }),
  defineArrayMember({
    name: "buttonGroup",
    type: "object",
    title: "Button Group",
    icon: SquareMousePointer,
    fields: [
      defineField({
        ...buttonsField,
        title: "Buttons",
        description:
          "Buttons sit next to each other, and move onto a new line if they don't fit.",
        validation: (Rule) =>
          Rule.required().min(1).error("Add at least one button"),
      }),
    ],
    preview: {
      select: { buttons: "buttons" },
      prepare: ({ buttons }: { buttons?: { text?: string }[] }) => ({
        title:
          buttons?.map(({ text }) => text || "Untitled Button").join(" | ") ||
          "No buttons yet",
        subtitle: "Button Group",
      }),
    },
  }),
];

export const richText = defineType({
  name: "richText",
  type: "array",
  of: richTextMembers,
});

export const memberTypes = richTextMembers.map((member) => member.name);

type Type = NonNullable<(typeof memberTypes)[number]>;

export const customRichText = (
  type: Type[],
  options?: { name?: string; title?: string; group?: string },
) => {
  const { name } = options ?? {};
  const customMembers = richTextMembers.filter(
    (member) => member.name && type.includes(member.name),
  );
  return defineField({
    ...options,
    name: name ?? "richText",
    type: "array",
    of: customMembers,
  });
};
