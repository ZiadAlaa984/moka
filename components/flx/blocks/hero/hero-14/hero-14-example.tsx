import { useTranslations } from "next-intl";
import { Hero14, type Hero14Props } from "./hero-14";
import DATA from "@/data";

export function Hero14Example() {
  const t = useTranslations("hero");
  const {googleMapsUrl,googleRating,googleReviewCount,imageHero } = DATA
const values = {
  title: t("headline"),
  description: t("subheading"),
  image: imageHero,
  imageAlt: t("headline"),
  animation: "subtle",
  variant: "standard",
  googleRating,
  googleReviewCount,
  googleMapsUrl,
  primaryCTA: {
    ctaEnabled: true,
    text: t("primaryCta"),
    link: "#menu",
    size: "default",
  },
} satisfies Hero14Props
  return <Hero14 {...values} />;
}