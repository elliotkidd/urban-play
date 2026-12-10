"use client";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@workspace/ui/components/navigation-menu";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";

import { useIsMobile } from "@/hooks/use-is-mobile";

import { Logo } from "./logo";
import { SanityButtons } from "./sanity-buttons";
import { NavBarColumnType, NavBarLinkType } from "@/lib/sanity/queries/link";
import { NavBarType } from "@/lib/sanity/queries/documents";
import useStore from "@/store/header";
import { getColorSchemeStyle } from "@/utils/utils";

import { useTransitionRouter } from "next-view-transitions";
import PageAnimation from "./PageAnimation";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { ChevronLeftIcon } from "lucide-react";
import { useLenisNavigation } from "@/hooks/use-lenis-navigation";
import { useLenis } from "@/lib/lenis";
import { NavDrawer } from "./nav-drawer";

const DURATION = 0.35;
const DELAY = 0.15;

const TRANSITION_WITH_DELAY = {
  duration: DURATION,
  delay: DELAY,
};

const TRANSITION_WITHOUT_DELAY = {
  duration: DURATION,
};

const SPRING_TRANSITION = {
  type: "spring",
  bounce: 0.6,
  visualDuration: 0.35,
};

// How far the outer lines travel to meet in the middle, for each trigger size
const MENU_TRIGGER_LINE_OFFSET = {
  mobile: 8,
  desktop: 4,
};

const menuTriggerLineTopVariants = (offset: number) => ({
  open: {
    rotate: -45,
    top: offset,
    transition: { ...TRANSITION_WITH_DELAY, ...SPRING_TRANSITION },
  },
  closed: {
    rotate: 0,
    top: 0,
    transition: { ...TRANSITION_WITHOUT_DELAY, ...SPRING_TRANSITION },
  },
});

const menuTriggerLineMiddleVariants = {
  open: {
    scale: 0,
    transition: TRANSITION_WITHOUT_DELAY,
  },
  closed: {
    scale: 1,
    transition: TRANSITION_WITH_DELAY,
  },
};

const menuTriggerLineBottomVariants = (offset: number) => ({
  open: {
    rotate: 45,
    bottom: offset,
    transition: { ...TRANSITION_WITH_DELAY, ...SPRING_TRANSITION },
  },
  closed: {
    rotate: 0,
    bottom: 0,
    transition: { ...TRANSITION_WITHOUT_DELAY, ...SPRING_TRANSITION },
  },
});

function MenuTrigger({
  isOpen,
  setIsOpen,
  disabled,
  size = "mobile",
  className,
  ...props
}: {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  disabled?: boolean;
  size?: keyof typeof MENU_TRIGGER_LINE_OFFSET;
} & React.HTMLAttributes<HTMLButtonElement>) {
  const offset = MENU_TRIGGER_LINE_OFFSET[size];

  return (
    <button
      type="button"
      onClick={() => setIsOpen(!isOpen)}
      className={cn(
        "menu-trigger-btn",
        size === "desktop" && "menu-trigger-btn--desktop",
        className,
      )}
      disabled={disabled}
      aria-expanded={isOpen}
      {...props}
    >
      <div className="relative flex gap-[7px] flex-col">
        <motion.span
          className="menu-trigger-btn-line"
          initial={{ rotate: 0, top: 0 }}
          animate={isOpen ? "open" : "closed"}
          variants={menuTriggerLineTopVariants(offset)}
        ></motion.span>
        <motion.span
          className="menu-trigger-btn-line"
          style={{
            originX: "right",
            // Centre the 1px line on a whole pixel so it stays crisp
            top: "calc(50% - 0.5px)",
          }}
          initial={{ scale: 0 }}
          animate={isOpen ? "open" : "closed"}
          variants={menuTriggerLineMiddleVariants}
        ></motion.span>
        <motion.span
          initial={{ rotate: 0, bottom: 0 }}
          animate={isOpen ? "open" : "closed"}
          variants={menuTriggerLineBottomVariants(offset)}
          className="menu-trigger-btn-line relative"
        ></motion.span>
      </div>
      <span className="sr-only">{isOpen ? "Close menu" : "Open menu"}</span>
    </button>
  );
}

interface MenuItem {
  title: string;
  href?: string;
}

function MenuItemLink({
  item,
  className,
  onNavigate,
}: {
  item: MenuItem;
  className?: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const router = useTransitionRouter();
  const { handleNavigation } = useLenisNavigation();

  return (
    <Link
      className={cn(
        "select-none leading-none outline-none items-center text-center text-nowrap transition-all duration-500 lg:hover:opacity-100",
        pathname !== item.href && "lg:opacity-60",
        className,
      )}
      aria-label={`Link to ${item.title ?? item.href}`}
      scroll={false}
      onClick={(e) => {
        e.preventDefault();
        handleNavigation();
        onNavigate?.();
        router.push((item.href as string) ?? "/", {
          onTransitionReady: PageAnimation,
        });
      }}
      href={item.href ?? "/"}
    >
      <div className="">{item.title}</div>
    </Link>
  );
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? "100%" : "-100%",
    opacity: 0,
  }),
};

const slideTransition = {
  x: { type: "spring", stiffness: 300, damping: 30 },
  opacity: { duration: 0.2 },
};

// The columns sit to the right of the main menu, so opening one slides
// everything left and going back slides it right
const panelVariants = {
  shown: { x: 0, opacity: 1 },
  left: { x: "-100%", opacity: 0 },
  right: { x: "100%", opacity: 0 },
};

const panelTransition = {
  x: { type: "spring", stiffness: 300, damping: 30 },
  opacity: { duration: 0.2 },
};

const menuVariants = (isNavigating: boolean) => ({
  open: {
    height: "calc(100vh - 8rem)",
    transition: {
      duration: 0.5,
      // type: "spring",
      // bounce: 0.4,
    },
  },
  closed: {
    height: "0",
    transition: isNavigating
      ? { duration: 0 }
      : {
          duration: 0.5,
          delay: 0.5,
          type: "tween",
          ease: "easeOut",
        },
  },
});

const menuContentVariants = (isNavigating: boolean) => ({
  open: {
    opacity: 1,
    transition: {
      duration: 0.5,
      delay: 0.5,
    },
  },
  closed: {
    opacity: 0,
    transition: isNavigating ? { duration: 0 } : { duration: 0.5 },
  },
});

const MAIN_PANEL = "main-menu";

function MobileMenuPanels({
  columns,
  onNavigate,
}: {
  columns: NavBarType["columns"];
  onNavigate: () => void;
}) {
  const [currentPanel, setCurrentPanel] = useState(MAIN_PANEL);
  // The next panel waits for this one to slide out before it slides in
  const [leavingPanel, setLeavingPanel] = useState<string | null>(null);

  const showPanel = (panel: string) => {
    setLeavingPanel(currentPanel);
    setCurrentPanel(panel);
  };

  const getPanelProps = (panel: string, side: "left" | "right") => {
    const isShown = panel === currentPanel && leavingPanel === null;

    return {
      inert: !isShown,
      initial: false,
      animate: isShown ? "shown" : side,
      variants: panelVariants,
      transition: panelTransition,
      onAnimationComplete: (variant: unknown) => {
        if (variant !== side) return;
        setLeavingPanel((leaving) => (leaving === panel ? null : leaving));
      },
    };
  };

  return (
    <div
      className="flex-1 overflow-hidden relative text-left"
      data-lenis-prevent
    >
      <motion.div
        {...getPanelProps(MAIN_PANEL, "left")}
        className={cn(
          "absolute inset-0 p-fluid-xs overflow-y-scroll",
          "space-y-fluid-xs",
        )}
      >
        {columns?.map((column) => {
          if (column._type === "navbarColumn") {
            const columnData = column as NavBarColumnType;
            return (
              <button
                key={`column-${column._key}`}
                type="button"
                onClick={() => showPanel(column._key)}
                className="font-bold text-left hover:bg-accent hover:text-accent-foreground rounded-md transition-colors flex items-center w-full justify-between text-[35px] leading-[95%] font-heading uppercase"
              >
                <span>{columnData.title}</span>
                <span className="relative flex-shrink-0 h-[20px] w-[20px]">
                  <span
                    className="absolute w-full h-0.5 bg-text transition-[background-color,transform] duration-500 top-1/2 -translate-x-1/2 rotate-180 group-data-[state=open]/trigger:rotate-0 lg:group-data-[state=open]/trigger:bg-white lg:group-hover:bg-white"
                    style={{
                      transition: "background-color 0.5s, transform 0.5s",
                    }}
                  ></span>
                  <span
                    className="absolute w-full h-0.5 bg-text transition-[background-color,transform] duration-500 top-1/2 -translate-x-1/2 rotate-[270deg] group-data-[state=open]/trigger:rotate-0 lg:group-data-[state=open]/trigger:bg-white lg:group-hover:bg-white"
                    style={{
                      transition: "background-color 0.5s, transform 0.5s",
                    }}
                  ></span>
                </span>
              </button>
            );
          }
          const { name, _key } = column as NavBarLinkType;
          return (
            <NavbarColumnLink
              key={`column-link-${name}-${_key}`}
              column={column as NavBarLinkType}
              className="text-[35px] leading-[95%] font-heading uppercase block"
              onNavigate={onNavigate}
            />
          );
        })}
      </motion.div>
      {columns?.map((column) => {
        if (column._type !== "navbarColumn") return null;

        const { _key, links } = column as NavBarColumnType;
        return (
          <motion.div
            key={`column-${_key}`}
            {...getPanelProps(_key, "right")}
            className={cn(
              "absolute inset-0 p-fluid-xs overflow-y-scroll",
              "space-y-4",
            )}
          >
            <button
              type="button"
              onClick={() => showPanel(MAIN_PANEL)}
              className="text-[18px] font-semibold leading-none text-left transition-colors flex items-center gap-1.5"
            >
              <ChevronLeftIcon className="w-5 h-5" />
              <span>Back</span>
            </button>
            <hr />
            {links?.map((link) => (
              <MenuItemLink
                key={link._key}
                item={{
                  href: (link.url?.href as string) ?? "",
                  title: link.name ?? "",
                }}
                className="text-[20px] font-bold leading-none text-left block"
                onNavigate={onNavigate}
              />
            ))}
          </motion.div>
        );
      })}
    </div>
  );
}

function MobileNavbar({
  navbarData,
  headerStyle,
  isMobile,
}: {
  navbarData: NavBarType;
  headerStyle: React.CSSProperties;
  isMobile?: boolean;
}) {
  const { columns, buttons } = navbarData ?? {};
  const [isOpen, setIsOpen] = useState(false);
  // Set when a menu link is clicked, so the menu closes without animating
  const [isNavigating, setIsNavigating] = useState(false);
  // Changes each time the menu closes, so it opens on the main list again
  const [closeCount, setCloseCount] = useState(0);

  const path = usePathname();

  // biome-ignore lint/correctness/useExhaustiveDependencies: This is intentional
  useEffect(() => {
    setIsOpen(false);
  }, [path, isMobile]);

  const toggleMenu: Dispatch<SetStateAction<boolean>> = (value) => {
    setIsNavigating(false);
    setIsOpen(value);
  };

  return (
    <header id="mobile-navbar" style={headerStyle}>
      <div className="navbar-backdrop-mobile" />
      <nav className="flex w-full items-center justify-between gap-5">
        <Logo className="w-[50px]" />
        <MenuTrigger isOpen={isOpen} setIsOpen={toggleMenu} />
      </nav>
      {/* Always in the page, even when closed, so search engines find its links */}
      <motion.div
        inert={!isOpen}
        initial={false}
        animate={isOpen ? "open" : "closed"}
        variants={menuVariants(isNavigating)}
        onAnimationComplete={(variant) => {
          if (variant === "closed") setCloseCount((count) => count + 1);
        }}
        className="flex"
      >
        <motion.div
          initial={false}
          animate={isOpen ? "open" : "closed"}
          variants={menuContentVariants(isNavigating)}
          className="flex-1 flex flex-col relative"
        >
          <MobileMenuPanels
            key={closeCount}
            columns={columns}
            onNavigate={() => setIsNavigating(true)}
          />
          <SanityButtons
            buttons={buttons}
            className="flex flex-col gap-4 p-2.5"
            buttonClassName="btn--header w-full"
          />
        </motion.div>
      </motion.div>
    </header>
  );
}

function NavbarColumnLink({
  column,
  className,
  onNavigate,
}: {
  column: NavBarLinkType | NavBarColumnType;
  className?: string;
  onNavigate?: () => void;
}) {
  if (column._type !== "navbarLink") return null;

  const { url, name } = column as NavBarLinkType;
  const router = useTransitionRouter();
  const pathname = usePathname();
  const { handleNavigation } = useLenisNavigation();

  return (
    <Link
      href={url?.href ?? "#"}
      onClick={(e) => {
        e.preventDefault();
        handleNavigation();
        onNavigate?.();
        router.push((url?.href as string) ?? "/", {
          onTransitionReady: PageAnimation,
        });
      }}
      target={url?.openInNewTab ? "_blank" : "_self"}
      className={cn(
        "text-nowrap font-medium transition-opacity duration-500 lg:hover:opacity-100",
        pathname !== url?.href && "lg:opacity-60",
        className,
      )}
    >
      {name}
    </Link>
  );
}

function NavbarColumn({
  column,
}: {
  column: NavBarColumnType | NavBarLinkType;
}) {
  if (column._type !== "navbarColumn") return null;
  const router = useTransitionRouter();
  const pathname = usePathname();
  const { handleNavigation } = useLenisNavigation();

  const { title, links, url } = column as NavBarColumnType;

  return (
    <NavigationMenuList>
      <NavigationMenuItem className="">
        <NavigationMenuTrigger
          className={cn(pathname === url?.href && "opacity-100")}
        >
          <Link
            href={url?.href ?? "#"}
            onClick={(e) => {
              e.preventDefault();
              handleNavigation();
              router.push((url?.href as string) ?? "/", {
                onTransitionReady: PageAnimation,
              });
            }}
          >
            {title}
          </Link>
        </NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul className="px-5 pt-[5px] pb-[15px] space-y-5 text-xs">
            {links?.map((item) => (
              <li key={`${item._key}-${item.name}`}>
                <MenuItemLink
                  item={{
                    href: (item.url?.href as string) ?? "",
                    title: item.name ?? "",
                  }}
                />
              </li>
            ))}
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
    </NavigationMenuList>
  );
}

export function DesktopNavbar({ navbarData }: { navbarData: NavBarType }) {
  const { columns, buttons } = navbarData ?? {};

  return (
    <>
      <NavigationMenu className="space-x-5">
        {columns?.map((column: NavBarColumnType | NavBarLinkType) => {
          return column._type === "navbarColumn" ? (
            <NavbarColumn key={`nav-${column._key}`} column={column} />
          ) : (
            <NavbarColumnLink
              key={`nav-${column._key}`}
              column={column}
              className="text-xs"
            />
          );
        })}
      </NavigationMenu>
      {buttons && buttons.length > 0 && (
        <div className="justify-self-end flex items-center gap-4 ml-5 z-10">
          <SanityButtons
            buttons={buttons}
            className="flex items-center gap-4"
            buttonSize="header"
            buttonClassName="btn--header"
          />
        </div>
      )}
    </>
  );
}

function DesktopHeader({
  navbarData,
  headerStyle,
  isMobile,
}: {
  navbarData: NavBarType;
  headerStyle: React.CSSProperties;
  isMobile?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  // Set when a drawer link is clicked, so the drawer closes without animating
  const [instantClose, setInstantClose] = useState(false);
  const isNavigatingRef = useRef(false);
  const lenis = useLenis();
  const path = usePathname();

  // biome-ignore lint/correctness/useExhaustiveDependencies: This is intentional
  useEffect(() => {
    setIsOpen(false);
    isNavigatingRef.current = false;
  }, [path, isMobile]);

  // Hold the page still and listen for Escape while the drawer is open
  useEffect(() => {
    if (!isOpen) return;

    lenis?.stop();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      // Navigation restarts Lenis itself once the new page is in
      if (!isNavigatingRef.current) lenis?.start();
    };
  }, [isOpen, lenis]);

  const toggleMenu: Dispatch<SetStateAction<boolean>> = (value) => {
    setInstantClose(false);
    setIsOpen(value);
  };

  return (
    <>
      <div className="navbar-logo" style={headerStyle}>
        <Logo className="w-[49px] h-auto" />
      </div>
      {isOpen && (
        <div
          className="nav-drawer-overlay"
          onClick={() => setIsOpen(false)}
          aria-hidden
        />
      )}
      <header
        id="navbar"
        style={headerStyle}
        data-state={isOpen ? "open" : "closed"}
        data-instant={instantClose || undefined}
      >
        <div className="navbar-backdrop-desktop" />
        <div className="navbar-bar-items" inert={isOpen}>
          <DesktopNavbar navbarData={navbarData} />
        </div>
        <MenuTrigger
          size="desktop"
          isOpen={isOpen}
          setIsOpen={toggleMenu}
          aria-controls="nav-drawer"
          className="ml-1 z-10"
        />
        <NavDrawer
          navbarData={navbarData}
          isOpen={isOpen}
          instantClose={instantClose}
          onClose={() => setIsOpen(false)}
          onNavigate={() => {
            isNavigatingRef.current = true;
            setInstantClose(true);
            setIsOpen(false);
          }}
        />
      </header>
    </>
  );
}

// Both navbars are always in the page and navbar.scss shows the one that fits
// the screen. That way every menu link is in the HTML as it loads, at any
// screen size, which is how search engines find them. The bar's dropdowns only
// load their links on hover, but the mobile menu lists the same ones.
export function NavbarClient({ navbarData }: { navbarData: NavBarType }) {
  const isMobile = useIsMobile();
  const colorScheme = useStore((state) => state.colorScheme);

  // Use the color scheme from global state, falling back to the default from navbarData
  const headerStyle = getColorSchemeStyle(
    colorScheme ?? navbarData.defaultColorScheme,
  );

  return (
    <>
      <MobileNavbar
        navbarData={navbarData}
        headerStyle={headerStyle}
        isMobile={isMobile}
      />
      <DesktopHeader
        navbarData={navbarData}
        headerStyle={headerStyle}
        isMobile={isMobile}
      />
    </>
  );
}

function SkeletonMobileNavbar() {
  return (
    <header id="mobile-navbar" className="md:hidden animate-pulse">
      <nav className="flex w-full items-center justify-between gap-5">
        <Logo className="w-[50px]" />
        <MenuTrigger isOpen={false} setIsOpen={() => {}} disabled />
      </nav>
    </header>
  );
}

function SkeletonDesktopNavbar() {
  return (
    <div className="hidden md:block">
      <div className="navbar-logo">
        <Logo className="w-[49px] h-auto" />
      </div>
      <header className="header-skeleton gap-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={`nav-item-skeleton-${index.toString()}`}
            className="h-[13px] w-14 rounded bg-text/20 animate-pulse"
          />
        ))}
        <div className="flex items-center gap-1">
          <div className="h-[35px] w-[89px] rounded-lg bg-text/20 animate-pulse" />
          <div className="size-[35px]" />
        </div>
      </header>
    </div>
  );
}

export function NavbarSkeletonResponsive() {
  return (
    <>
      <SkeletonMobileNavbar />
      <SkeletonDesktopNavbar />
    </>
  );
}
