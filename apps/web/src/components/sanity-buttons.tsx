"use client";

import { BUTTON_FRAGMENT } from "@/lib/sanity/queries/link";
import { TypeFromSelection } from "groqd";
import { twMerge } from "tailwind-merge";
import { Button } from "./ui/Button";
import Link from "next/link";
import PageAnimation from "./PageAnimation";
import { useTransitionRouter } from "next-view-transitions";
import { useLenisNavigation } from "@/hooks/use-lenis-navigation";

type SanityButtonsProps = {
  buttons: SanityButtonProps[] | null;
  className?: string;
  buttonClassName?: string;
  buttonSize?: "default" | "icon" | "header";
};

type SanityButtonProps = TypeFromSelection<typeof BUTTON_FRAGMENT>;

export function SanityButtons({
  buttons,
  className,
  buttonClassName,
  buttonSize,
}: SanityButtonsProps) {
  const router = useTransitionRouter();
  const { handleNavigation } = useLenisNavigation();

  if (!buttons?.length) return null;

  return (
    <div className={twMerge("flex flex-col sm:flex-row gap-4", className)}>
      {buttons.map(({ url, variant, text, _key }, i) => {
        return (
          <Link
            key={_key}
            onClick={(e) => {
              // The page transition is only for pages on this site. The browser
              // handles new tabs, other sites, email and phone links itself.
              const href = url?.href as string | undefined;
              if (url?.openInNewTab || (href && !href.startsWith("/"))) return;

              e.preventDefault();
              handleNavigation();
              router.push(href ?? "/", {
                onTransitionReady: PageAnimation,
              });
            }}
            href={url?.href ?? "#"}
            target={url?.openInNewTab ? "_blank" : "_self"}
          >
            <Button
              as="span"
              size={buttonSize}
              variant={variant}
              className={buttonClassName}
            >
              {text}
            </Button>
          </Link>
        );
      })}
    </div>
  );
}
