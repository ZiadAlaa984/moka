"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"

/* -------------------------------------------------------------------------- */
/*  DATA – edit everything here                                               */
/* -------------------------------------------------------------------------- */

const STORY = {
  eyebrow: "Crafting with love - Since 2001",
  title: "Bold flavours, local ingredients, crafted with love",
  button: { label: "Our story", href: "/about" },
}

type Slide = {
  label: string
  image: string
  alt: string
}

const SLIDES: Slide[] = [
  {
    label: "Fresh ingredients for your plate",
    image: "https://framerusercontent.com/images/pdPOZsZdYgE86u2b26GVhpigkzc.jpg",
    alt: "Crates of fresh vegetables held by a chef",
  },
  {
    label: "Meet the people behind the plates",
    image: "https://framerusercontent.com/images/mMZrigKmzjJkiRsRq3fBSweroo.jpg",
    alt: "Three smiling restaurant employees",
  },
  {
    label: "Your bite experience",
    image: "https://framerusercontent.com/images/TAjYjeNoUZUaHMBStsvcJfascM.jpg",
    alt: "Guests sharing food around a table",
  },
]

// Slides repeat this pattern (image size + vertical offset)
const STAGGER = [
  { image: "h-[320px] sm:h-[390px]", offset: "pt-7" },
  { image: "h-[360px] sm:h-[445px]", offset: "pt-0" },
  { image: "h-[320px] sm:h-[390px]", offset: "pt-20" },
]

// Repeated once so the loop has enough slides on wide screens.
// Keep this a multiple of STAGGER.length so the pattern stays consistent.
const LOOPED_SLIDES = [...SLIDES, ...SLIDES]

/* -------------------------------------------------------------------------- */
/*  COMPONENT                                                                 */
/* -------------------------------------------------------------------------- */

export function StoryCarousel() {
  const [api, setApi] = React.useState<CarouselApi>()

  return (
    <section className="w-full overflow-hidden py-16">
      {/* Header */}
      <div className="mx-auto mb-12 flex w-full max-w-4xl flex-col gap-6 px-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-wide text-primary">
            {STORY.eyebrow}
          </p>
          <h2 className="text-balance text-4xl font-light leading-[1.05] tracking-tight sm:text-6xl">
            {STORY.title}
          </h2>
          <Button  size="lg" className="mt-6 rounded-full">
            <Link href={STORY.button.href}>{STORY.button.label}</Link>
          </Button>
        </div>

        <div className="flex gap-2">
          <Button
            size="icon"
            className="size-8 rounded-full"
            aria-label="Previous slide"
            onClick={() => api?.scrollPrev()}
          >
            <ChevronLeft className="size-4" />
          </Button>
          <Button
            size="icon"
            className="size-8 rounded-full"
            aria-label="Next slide"
            onClick={() => api?.scrollNext()}
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>

      {/* Carousel */}
      <Carousel
        setApi={setApi}
        opts={{ loop: true, align: "center" }}
        className="w-full"
      >
        <CarouselContent className="items-start">
          {LOOPED_SLIDES.map((slide, i) => {
            const style = STAGGER[i % STAGGER.length]
            return (
              <CarouselItem
                key={`${slide.label}-${i}`}
                className="basis-[85%] sm:basis-[420px]"
              >
                <div className={style.offset}>
                  <p className="mb-2 px-5 font-mono text-[10px] uppercase tracking-wide text-primary">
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
