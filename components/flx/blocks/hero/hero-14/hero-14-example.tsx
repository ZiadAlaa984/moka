import { useTranslations } from "next-intl";
import { Hero14, type Hero14Props } from "./hero-14";

export function Hero14Example() {
  const t = useTranslations("hero");

  const values = {
    title: t("headline"),
    description: t("subheading"),
    image:
      "https://framerusercontent.com/images/JDRyCorPsaJpuEOTNz0kgSvMvk.png?scale-down-to=2048&width=2912&height=1632",
    imageAlt: t("headline"),
    animation: "subtle",
    variant: "standard",
    primaryCTA: {
      ctaEnabled: true,
      text: t("primaryCta"),
      link: "",
      size: "default",
    },
    secondaryCTA: {
      ctaEnabled: true,
      text: t("secondaryCta"),
      link: "",
      variant: "outline",
      size: "default",
    },
  } satisfies Hero14Props;

  return <Hero14 {...values} />;
}