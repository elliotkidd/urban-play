import type { HTMLAttributes } from "react";

import type { HeadingLevel } from "@/lib/heading-level";

// A section title at the heading level picked in the CMS. Titles are designed
// as H2s and keep that look whatever level is picked, since the level is for
// search engines and screen readers (see data-heading-style in
// typography.scss and tailwind.config.ts).
export function Heading({
  level,
  ...props
}: { level: HeadingLevel } & HTMLAttributes<HTMLHeadingElement>) {
  const Tag = level;
  return (
    <Tag data-heading-style={level === "h2" ? undefined : "h2"} {...props} />
  );
}
