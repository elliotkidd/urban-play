import { RichText } from "../richtext";
import { SanityButtons } from "../sanity-buttons";
import { CTAProps } from "@/lib/sanity/queries/sections";
import SanityImage from "../sanity-image";
import { VimeoVideo } from "../VimeoVideo";
import { LazyVideo } from "../LazyVideo";
import { extractVimeoId } from "@/utils/utils";
import { Heading } from "@/components/heading";
import { getHeadingLevel } from "@/lib/heading-level";

export function CTABlock({
  richText,
  title,
  headingLevel,
  buttons,
  image,
  video,
  vimeo,
  mediaType,
}: CTAProps) {
  return (
    <>
      {mediaType === "image" && image && (
        <SanityImage
          src={image}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      {mediaType === "video" && vimeo?.type === "page" ? (
        <VimeoVideo videoId={extractVimeoId(vimeo.url) || ""} />
      ) : mediaType === "video" && vimeo?.type === "asset" ? (
        <LazyVideo
          src={vimeo.url}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        video && (
          <LazyVideo
            src={video}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )
      )}
      <div className="absolute inset-0 bg-black/20" />
      <div className="wrapper pointer-events-none absolute grid lg:grid-cols-2 gap-fluid-sm prose py-fluid-sm">
        <Heading level={getHeadingLevel(headingLevel)} className="max-w-p mb-0">
          {title}
        </Heading>
        <div className="">
          <RichText
            richText={richText}
            className="text-balance max-w-p-lg mb-fluid"
          />
          <SanityButtons
            buttons={buttons}
            buttonClassName="w-full sm:w-auto"
            className="w-full sm:w-fit grid gap-2 sm:grid-flow-col lg:justify-start mb-8 pointer-events-auto not-prose"
          />
        </div>
      </div>
    </>
  );
}
