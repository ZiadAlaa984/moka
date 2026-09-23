import Image from "next/image"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

/* -------------------------------------------------------------------------- */
/*  DATA – edit everything here                                               */
/* -------------------------------------------------------------------------- */

const VISIT = {
  eyebrow: "Come visit us",
  title: "Come grab a Plate",
  description:
    "Bite is about simple pleasures — good food, warm space, and moments worth slowing down for.",

bookTable: {
  label: "Contact Us",
  href: "https://wa.me/201225747823",
},  googleMaps: {
    label: "Google maps",
    href: "https://maps.app.goo.gl/oSYbrFuXUa6PdZk4A",
  },

  image: {
    src: "https://framerusercontent.com/images/b6cJJHVpEDVD3V53QxItatc9a8.png",
    alt: "Grilled halloumi and quinoa bowl",
  },

  hours: {
    title: "Opening hours",
    rows: [
      { days: "Mon–Fri", time: "8:00 – 22:00" },
      { days: "Sat–Sun", time: "9:00 – 23:00" },
    ],
  },

  location: {
    title: "Located at",
    address: "Pohjoisesplanadi 10, Helsinki",
    buttonLabel: "Open in Maps",
    href: "https://maps.app.goo.gl/oSYbrFuXUa6PdZk4A",
  },
}

/* -------------------------------------------------------------------------- */
/*  COMPONENT                                                                 */
/* -------------------------------------------------------------------------- */

const mapEmbedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
  VISIT.location.address
)}&z=15&output=embed`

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
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16">
      {/* Header */}
      <div className="mx-auto mb-12 flex max-w-xl flex-col items-center text-center">
        <Badge
          variant="secondary"
          className="mb-3 rounded-md font-mono text-xs uppercase tracking-wide"
        >
          {VISIT.eyebrow}
        </Badge>

        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
          {VISIT.title}
        </h2>

        <p className="mt-4 text-muted-foreground">{VISIT.description}</p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button  size="lg" className="rounded-full">
            <Link href={VISIT.bookTable.href}>{VISIT.bookTable.label}</Link>
          </Button>
          <Button  variant="outline" size="lg" className="rounded-full">
            <a href={VISIT.googleMaps.href} target="_blank" rel="noreferrer">
              {VISIT.googleMaps.label}
            </a>
          </Button>
        </div>
      </div>

      {/* Image + map */}
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        {/* Image card */}
        <div className="relative h-[440px] overflow-hidden rounded-3xl border bg-muted lg:h-[660px]">
          <Image
            src={VISIT.image.src}
            alt={VISIT.image.alt}
            fill
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-cover"
          />

          <FloatingCard title={VISIT.hours.title}>
            <dl className="space-y-0.5">
              {VISIT.hours.rows.map((row) => (
                <div key={row.days} className="flex justify-center gap-1.5">
                  <dt className="font-medium">{row.days}:</dt>
                  <dd className="text-muted-foreground">{row.time}</dd>
                </div>
              ))}
            </dl>
          </FloatingCard>
        </div>

        {/* Map card */}
        <div className="relative h-[440px] overflow-hidden rounded-3xl border bg-muted lg:h-[660px]">
          <iframe
            title={`Map of ${VISIT.location.address}`}
            src={mapEmbedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="size-full border-0"
          />

          <FloatingCard title={VISIT.location.title}>
            <p className="mb-4">{VISIT.location.address}</p>
            <Button  variant="outline" className="rounded-full">
              <a href={VISIT.location.href} target="_blank" rel="noreferrer">
                {VISIT.location.buttonLabel}
              </a>
            </Button>
          </FloatingCard>
        </div>
      </div>
    </section>
  )
}

export default VisitSection