"use client";
import Logo from "@/assets/logo/logo";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Globe, TextAlignJustify } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { motion, useReducedMotion } from "motion/react";

export type NavigationSection = {
  title: string;
  href: string;
};

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "ar", label: "العربية" },
] as const;

const CollaborateButton = ({ text, className }: { text: string; className?: string }) => (
  <a  href="https://wa.me/201225747823">
    <Button
    className={cn(
      "relative text-sm font-medium rounded-full h-10 p-1 ps-4 pe-12 group transition-all duration-500 hover:ps-12 hover:pe-4 w-fit overflow-hidden hover:bg-primary/80",
      className
    )}
  >
    <span className="relative z-10 transition-all duration-500 hover:cursor-pointer">
      {text}
    </span>
    <div className="absolute end-1 w-8 h-8 bg-background text-foreground rounded-full flex items-center justify-center transition-all duration-500 group-hover:end-[calc(100%-36px)] group-hover:rotate-45">
      {/* rtl:-scale-x-100 mirrors the diagonal arrow so it still points "outward" in Arabic instead of pointing the wrong way */}
      <ArrowUpRight size={16} className="rtl:-scale-x-100" />
    </div>
  </Button>
  </a>
);

const LanguageSwitcher = ({ className }: { className?: string }) => {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const current = LANGUAGES.find((l) => l.code === locale) ?? LANGUAGES[0];

  const handleSelect = (code: string) => {
    if (code === locale) return;
    // Navigates to the same page under the new locale prefix, e.g. /en/about -> /ar/about
    router.replace(pathname, { locale: code });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-2 text-sm font-medium outline-none cursor-pointer transition-colors hover:bg-muted",
          className
        )}
      >
        <Globe size={16} />
        <span>{current.label}</span>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-36 mt-2">
        {LANGUAGES.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => handleSelect(lang.code)}
            className={cn(
              "cursor-pointer text-sm font-medium",
              lang.code === locale && "text-primary"
            )}
          >
            {lang.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

// Height of the fixed header, used both for the spacer below it and the
// IntersectionObserver's rootMargin so a section counts as "active" right
// as it clears the header, not only once it's fully in view.
const HEADER_OFFSET = 88;

const Navbar = () => {
  const t = useTranslations("navbar");
  const [sticky, setSticky] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>("");
  const reduceMotion = useReducedMotion();

  // Pulled straight from messages/{locale}.json -> navbar.items, so adding/renaming
  // a nav link is just editing that array, not this component.
  const navigationData = t.raw("items") as NavigationSection[];

  const handleScroll = useCallback(() => {
    setSticky(window.scrollY >= 50);
  }, []);

  const handleResize = useCallback(() => {
    if (window.innerWidth >= 768) setIsOpen(false);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [handleScroll, handleResize]);

  // Scrollspy: watch every section referenced by a nav link's hash and mark
  // whichever one currently crosses the header line as active.
  const navigationDataRef = useRef(navigationData);
  navigationDataRef.current = navigationData;

  useEffect(() => {
    const hashLinks = navigationDataRef.current
      .map((item) => item.href)
      .filter((href) => href.startsWith("#"));

    if (hashLinks.length === 0) return;

    const sections = hashLinks
      .map((href) => document.getElementById(href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Among sections currently intersecting the header line, pick the
        // one closest to the top so only one link is ever active at a time.
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveHash(`#${visible[0].target.id}`);
        }
      },
      {
        // Shrinks the viewport by the header height at the top so a section
        // is only "active" once it's actually visible below the navbar.
        rootMargin: `-${HEADER_OFFSET}px 0px -60% 0px`,
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [navigationData]);

  const isActive = (href: string) => href.startsWith("#") && href === activeHash;

  return (
    <div>
      {/* Spacer so fixed header doesn't cover the hero/first section */}
      <div style={{ height: HEADER_OFFSET }} aria-hidden="true" />

      <motion.header
        className="fixed inset-x-0 top-0 z-50 bg-background"
        initial={reduceMotion ? false : { y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-7xl mx-auto w-full px-4 py-4 sm:px-6">
          <nav
            className={cn(
              "w-full flex items-center h-fit justify-between gap-3.5 lg:gap-6 transition-all duration-500",
              sticky
                ? "p-2.5 bg-background/60 backdrop-blur-lg border border-border/40 shadow-2xl shadow-primary/5 rounded-full"
                : "bg-transparent border-transparent"
            )}
          >
            <a href="#hero">
              <Logo />
            </a>
            <div>
              <NavigationMenu className="max-lg:hidden bg-muted p-0.5 rounded-full">
                <NavigationMenuList className="flex gap-0">
                  {navigationData.map((navItem) => {
                    const active = isActive(navItem.href);
                    return (
                      <NavigationMenuItem key={navItem.title}>
                        <NavigationMenuLink
                          href={navItem.href}
                          aria-current={active ? "true" : undefined}
                          className={cn(
                            "relative px-2 lg:px-4 py-2 capitalize text-sm font-medium rounded-full transition-colors tracking-normal",
                            active
                              ? "text-foreground"
                              : "text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {active && (
                            <motion.span
                              layoutId="navbar-active-pill"
                              className="absolute inset-0 -z-10 rounded-full bg-background shadow-xs outline outline-border"
                              transition={
                                reduceMotion
                                  ? { duration: 0 }
                                  : { type: "spring", stiffness: 380, damping: 32 }
                              }
                            />
                          )}
                          {navItem.title}
                        </NavigationMenuLink>
                      </NavigationMenuItem>
                    );
                  })}
                </NavigationMenuList>
              </NavigationMenu>
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <LanguageSwitcher />
              <CollaborateButton text={t("cta")} />
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <LanguageSwitcher />

              <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
                <DropdownMenuTrigger className="rounded-full bg-background border border-border p-2 outline-none flex items-center justify-center cursor-pointer transition-colors">
                  <TextAlignJustify size={20} />
                  <span className="sr-only">{t("menuToggleLabel")}</span>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  className="w-56 mt-2"
                >
                  {navigationData.map((item) => (
                    <DropdownMenuItem
                      key={item.title}
                      onClick={() => setIsOpen(false)}
                      className={cn(isActive(item.href) && "text-primary")}
                    >
                      <a href={item.href} className="w-full cursor-pointer text-sm font-medium">{item.title}</a>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </nav>
        </div>
      </motion.header>
    </div>
  );
};

export default Navbar;