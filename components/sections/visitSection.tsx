"use client"

import Image from "next/image"
import Link from "next/link"
import { useTranslations } from "next-intl"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

/* -------------------------------------------------------------------------- */
/*  NON-TRANSLATABLE CONFIG – links, image src, address used for the map      */
/* -------------------------------------------------------------------------- */

const VISIT_CONFIG = {
  bookTable: {
    href: "https://wa.me/201225747823",
  },
  googleMaps: {
    href: "https://maps.app.goo.gl/oSYbrFuXUa6PdZk4A",
  },
  image: {
    src: "https://framerusercontent.com/images/b6cJJHVpEDVD3V53QxItatc9a8.png",
  },
  location: {
    // Kept in code since it's used to build the map embed URL directly.
    address: "Pohjoisesplanadi 10, Helsinki",
    href: "https://maps.app.goo.gl/oSYbrFuXUa6PdZk4A",
  },
}

/* -------------------------------------------------------------------------- */
/*  COMPONENT                                                                 */
/* -------------------------------------------------------------------------- */

// Small floating card used on top of both the image and the map
function FloatingCard({
  title,
  className,
  children,
}: {
  title: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={`absolute bottom-6 left-1/2 w-max max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-2xl border bg-card p-5 text-center text-card-foreground shadow-sm ${
        className ?? ""
      }`}
    >
      <p className="mb-3 font-mono text-xs uppercase tracking-wide text-muted-foreground">
        {title}
      </p>
      {children}
    </div>
  )
}

export function VisitSection() {
  const t = useTranslations("visit")

  const mapEmbedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    VISIT_CONFIG.location.address
  )}&z=15&output=embed`

  const hourRows = [
    { key: "weekdays" as const },
    { key: "weekend" as const },
  ]

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16">
      {/* Header */}
      <div className="mx-auto mb-12 flex max-w-xl flex-col items-center text-center">
        <Badge
          variant="secondary"
          className="mb-3 rounded-md font-mono text-xs uppercase tracking-wide"
        >
          {t("eyebrow")}
        </Badge>

        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
          {t("title")}
        </h2>

        <p className="mt-4 text-muted-foreground">{t("description")}</p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button size="lg" className="rounded-full">
            <Link href={VISIT_CONFIG.bookTable.href}>
              {t("bookTable.label")}
            </Link>
          </Button>
          <Button variant="outline" size="lg" className="rounded-full">
            <a
              href={VISIT_CONFIG.googleMaps.href}
              target="_blank"
              rel="noreferrer"
            >
              {t("googleMaps.label")}
            </a>
          </Button>
        </div>
      </div>

      {/* Image + map */}
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        {/* Image card */}
        <div className="relative h-[440px] overflow-hidden rounded-3xl border bg-muted lg:h-[660px]">
          <Image
            src={VISIT_CONFIG.image.src}
            alt={t("image.alt")}
            fill
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-cover"
          />

          <FloatingCard title={t("hours.title")}>
            <dl className="space-y-0.5">
              {hourRows.map(({ key }) => (
                <div key={key} className="flex justify-center gap-1.5">
                  <dt className="font-medium">{t(`hours.rows.${key}.days`)}:</dt>
                  <dd className="text-muted-foreground">
                    {t(`hours.rows.${key}.time`)}
                  </dd>
                </div>
              ))}
            </dl>
          </FloatingCard>
        </div>

        {/* Map card */}
        <div className="relative h-[440px] overflow-hidden rounded-3xl border bg-muted lg:h-[660px]">
          <iframe
            title={`Map of ${VISIT_CONFIG.location.address}`}
            src={mapEmbedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="size-full border-0"
          />

          <FloatingCard title={t("location.title")}>
            <p className="mb-4">{t("location.address")}</p>
            <Button variant="outline" className="rounded-full">
              <a href={VISIT_CONFIG.location.href} target="_blank" rel="noreferrer">
                {t("location.buttonLabel")}
              </a>
            </Button>
          </FloatingCard>
        </div>
      </div>
    </section>
  )
}

export default VisitSection