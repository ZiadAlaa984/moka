"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"

/* -------------------------------------------------------------------------- */
/*  NON-TRANSLATABLE CONFIG – images, href                                    */
/* -------------------------------------------------------------------------- */

const STORY_CONFIG = {
  button: { href: "/about" },
}

type SlideConfig = {
  image: string
}

const SLIDES_CONFIG: SlideConfig[] = [
  { image: "https://framerusercontent.com/images/pdPOZsZdYgE86u2b26GVhpigkzc.jpg" },
  { image: "https://framerusercontent.com/images/mMZrigKmzjJkiRsRq3fBSweroo.jpg" },
  { image: "https://framerusercontent.com/images/TAjYjeNoUZUaHMBStsvcJfascM.jpg" },
]

// Slides repeat this pattern (image size + vertical offset)
const STAGGER = [
  { image: "h-[320px] sm:h-[390px]", offset: "pt-7" },
  { image: "h-[360px] sm:h-[445px]", offset: "pt-0" },
  { image: "h-[320px] sm:h-[390px]", offset: "pt-20" },
]

/* -------------------------------------------------------------------------- */
/*  COMPONENT                                                                 */
/* -------------------------------------------------------------------------- */

type SlideCopy = {
  label: string
  alt: string
}

export function StoryCarousel() {
  const t = useTranslations("story")
  const locale = useLocale()
  const isRtl = locale === "ar"

  const slidesCopy = t.raw("slides") as SlideCopy[]
  const slides = SLIDES_CONFIG.map((config, i) => ({
    ...config,
    ...slidesCopy[i],
  }))

  // Repeated once so the loop has enough slides on wide screens.
  // Keep this a multiple of STAGGER.length so the pattern stays consistent.
  const loopedSlides = [...slides, ...slides]

  const [api, setApi] = React.useState<CarouselApi>()

  return (
    <section id="events" className="w-full overflow-hidden pb-16">
      {/* Header */}
      <div className="mx-auto mb-12 flex w-full max-w-4xl flex-col gap-6 px-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="mb-3  text-xs uppercase tracking-wide text-primary">
            {t("eyebrow")}
          </p>
          <h2 className="text-balance text-4xl font-light leading-[1.05] tracking-tight sm:text-6xl">
            {t("title")}
          </h2>
          {/* <Button size="lg" className="mt-6 rounded-full">
            <Link href={STORY_CONFIG.button.href}>{t("button.label")}</Link>
          </Button> */}
        </div>

        <div className="flex gap-2">
          <Button
            size="icon"
            className="size-8 rounded-full"
            aria-label={t("prevSlide")}
            onClick={() => api?.scrollPrev()}
          >
            {isRtl ? (
              <ChevronRight className="size-4" />
            ) : (
              <ChevronLeft className="size-4" />
            )}
          </Button>
          <Button
            size="icon"
            className="size-8 rounded-full"
            aria-label={t("nextSlide")}
            onClick={() => api?.scrollNext()}
          >
            {isRtl ? (
              <ChevronLeft className="size-4" />
            ) : (
              <ChevronRight className="size-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Carousel */}
      <Carousel
        setApi={setApi}
        opts={{ loop: true, align: "center", direction: isRtl ? "rtl" : "ltr" }}
        className="w-full"
        dir={isRtl ? "rtl" : "ltr"}
      >
        <CarouselContent className="items-start">
          {loopedSlides.map((slide, i) => {
            const style = STAGGER[i % STAGGER.length]
            return (
              <CarouselItem
                key={`${slide.label}-${i}`}
                className="basis-[85%] sm:basis-[420px]"
              >
                <div className={style.offset}>
                  <p className="mb-2 px-5   uppercase tracking-wide text-primary">
                    {slide.label}
                  </p>
                  <div
                    className={`relative w-full overflow-hidden rounded-3xl border bg-muted ${style.image}`}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.alt}
                      fill
                      sizes="(min-width: 640px) 420px, 85vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </CarouselItem>
            )
          })}
        </CarouselContent>
      </Carousel>
    </section>
  )
}

export default StoryCarousel