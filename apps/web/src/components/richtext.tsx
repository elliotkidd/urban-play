import Link from "next/link";
import {
  PortableText,
  type PortableTextBlock,
  type PortableTextReactComponents,
} from "next-sanity";

import { parseChildrenToSlug } from "@/utils";
import SanityImage from "./sanity-image";
import { SanityButtons } from "./sanity-buttons";
import { twMerge } from "tailwind-merge";
import { cn } from "@/lib/utils";
import { getCroppedAspectRatio } from "@/lib/sanity/image";
import { YoutubeEmbed } from "./YoutubeEmbed";

// Links and buttons use pointer-events-auto because some sections turn off
// clicks on their text, so the video behind gets them
const components: Partial<PortableTextReactComponents> = {
  block: {
    normal: ({ children }) => {
      const isEmpty =
        children &&
        Array.isArray(children) &&
        children.length === 1 &&
        children[0].length === 0;

      return isEmpty ? <br /> : <p>{children}</p>;
    },
    lead: ({ children }: any) => <p className="lead">{children}</p>,
    h2: ({ children, value }) => {
      const slug = parseChildrenToSlug(value.children);
      return (
        <h2 id={slug} className="scroll-m-20 first:mt-0">
          {children}
        </h2>
      );
    },
    h3: ({ children, value }) => {
      const slug = parseChildrenToSlug(value.children);
      return (
        <h3 id={slug} className="scroll-m-20 font-semibold">
          {children}
        </h3>
      );
    },
    h4: ({ children, value }) => {
      const slug = parseChildrenToSlug(value.children);
      return (
        <h4 id={slug} className="scroll-m-20 font-semibold">
          {children}
        </h4>
      );
    },
    h5: ({ children, value }) => {
      const slug = parseChildrenToSlug(value.children);
      return (
        <h5 id={slug} className="scroll-m-20">
          {children}
        </h5>
      );
    },
    h6: ({ children, value }) => {
      const slug = parseChildrenToSlug(value.children);
      return (
        <h6 id={slug} className="scroll-m-20 text-base">
          {children}
        </h6>
      );
    },
    inline: ({ children }) => <span>{children}</span>,
  },
  marks: {
    code: ({ children }) => (
      <code className="rounded-md border-[1px] border-white border-opacity-10  bg-opacity-5 p-1 text-sm lg:whitespace-nowrap">
        {children}
      </code>
    ),
    customLink: ({ children, value }) => {
      const { href, openInNewTab } = value?.customLink ?? value ?? {};

      // The linked page may have been unpublished, so just show the words
      if (!href || href === "#") return <>{children}</>;

      return (
        <Link
          className="text-inherit [font-weight:inherit] underline decoration-dotted underline-offset-2 pointer-events-auto"
          href={href}
          prefetch={false}
          aria-label={`Link to ${href}`}
          target={openInNewTab ? "_blank" : "_self"}
        >
          {children}
        </Link>
      );
    },
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal">{children}</ol>,
  },
  listItem: {
    bullet: ({ children }) => <li className="">{children}</li>,
    number: ({ children }) => <li className="">{children}</li>,
  },
  types: {
    image: ({ value }) => {
      const isPortrait = getCroppedAspectRatio(value) < 1;

      return (
        <SanityImage
          src={value}
          style={{
            maxWidth: isPortrait ? "870px" : "100%",
          }}
          className={cn(
            "my-fluid-lg w-full overflow-hidden object-cover rounded-lg",
            isPortrait && "max-w-section-heading mx-auto",
          )}
        />
      );
    },
    video: ({ value }) => {
      return <YoutubeEmbed url={value.url} />;
    },
    buttonGroup: ({ value }) => (
      <SanityButtons
        buttons={value.buttons}
        className="rich-text-buttons not-prose my-6 flex-row flex-wrap pointer-events-auto"
        // Text columns can be narrow, so long labels wrap
        buttonClassName="btn--wrap"
      />
    ),
  },
  hardBreak: () => <br />,
};

export function RichText<T>({
  richText,
  className,
}: {
  richText?: T | null;
  className?: string;
}) {
  if (!richText) return null;

  return (
    <div className={twMerge("prose prose-headings:scroll-m-24", className)}>
      <PortableText
        value={richText as unknown as PortableTextBlock[]}
        components={components}
        onMissingComponent={(_, { nodeType, type }) =>
          console.log("missing component", nodeType, type)
        }
      />
    </div>
  );
}
