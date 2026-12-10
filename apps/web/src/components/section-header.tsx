import { SectionHeaderProps } from "@/lib/sanity/queries/sections";
import { SanityButtons } from "./sanity-buttons";
import { twMerge } from "tailwind-merge";
import { Heading } from "@/components/heading";
import { getHeadingLevel } from "@/lib/heading-level";

export default function SectionHeader({
  title,
  headingLevel,
  buttons,
  className,
}: SectionHeaderProps & { className?: string }) {
  return (
    <div
      className={twMerge(
        "flex flex-col w-full lg:flex-row lg:justify-between items-start prose gap-fluid-sm pt-1",
        className,
      )}
    >
      {title && (
        <Heading
          level={getHeadingLevel(headingLevel)}
          className="text-balance mb-0"
          dangerouslySetInnerHTML={{ __html: title }}
        />
      )}
      {buttons && (
        <SanityButtons
          buttons={buttons}
          buttonSize="default"
          className="flex items-center gap-2"
        />
      )}
    </div>
  );
}
