"use client"

import Image from "next/image"
import Link from "next/link"
import { useLocale, useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"

/* -------------------------------------------------------------------------- */
/*  NON-TRANSLATABLE CONFIG – hrefs, dates, images                            */
/* -------------------------------------------------------------------------- */

const BLOG_CONFIG = {
  allPosts: { href: "/blog" },
}

type PostConfig = {
  date: string // ISO format: YYYY-MM-DD
  href: string
  image: string
}

const POSTS_CONFIG: PostConfig[] = [
  {
    date: "2026-01-31",
    href: "/blog/our-minimalist-approach-to-seasonal-ingredients",
    image:
      "https://framerusercontent.com/images/lJHMnr43Aq8VBi75xMAPfACoTDU.png?scale-down-to=2048&width=2912&height=1632",
  },
  {
    date: "2026-01-22",
    href: "/blog/the-bite-guide-to-comfort-food-modernized",
    image:
      "https://framerusercontent.com/images/f8cGyIEl8JcV5NwGEZRUlF3qKes.png?scale-down-to=2048&width=2912&height=1632",
  },
  {
    date: "2025-12-19",
    href: "/blog/behind-the-counter-a-day-in-the-life-at-bite",
    image:
      "https://framerusercontent.com/images/LQa39PUuaODTU70ErzZZB7qWsQ.png?scale-down-to=2048&width=2912&height=1632",
  },
]

type PostCopy = {
  title: string
  alt: string
}

/* -------------------------------------------------------------------------- */
/*  COMPONENT                                                                 */
/* -------------------------------------------------------------------------- */

export function BlogSection() {
  const t = useTranslations("blog")
  const locale = useLocale()
  const postsCopy = t.raw("posts") as PostCopy[]

  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat(locale, {
      month: "short",
      day: "2-digit",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(iso))

  const posts = POSTS_CONFIG.map((config, i) => ({
    ...config,
    ...postsCopy[i],
  }))

  return (
    <section id="Latest_updates" className="mx-auto w-full max-w-6xl px-4 py-16">
      {/* Header */}
      <div className="mb-10 grid gap-4 md:grid-cols-2 md:items-start">
        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
          {t("title")}
        </h2>
        <p className="max-w-md text-sm text-muted-foreground">
          {t("description")}
        </p>
      </div>

      {/* Posts */}
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <li key={post.href}>
            <Link
              href={post.href}
              className="group block rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
            >
              <div className="relative aspect-square overflow-hidden rounded-3xl border bg-muted">
                <Image
                  src={post.image}
                  alt={post.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="px-5 pt-5">
                <time
                  dateTime={post.date}
                  className="font-mono text-xs uppercase tracking-wide text-primary"
                >
                  {formatDate(post.date)}
                </time>
                <h3 className="mt-2 max-w-[16rem] text-balance text-xl leading-tight group-hover:underline">
                  {post.title}
                </h3>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {/* CTA */}
      {/* <div className="mt-12 flex justify-center">
        <Button size="lg" className="rounded-full">
          <Link href={BLOG_CONFIG.allPosts.href}>{t("allPosts.label")}</Link>
        </Button>
      </div> */}
    </section>
  )
}

export default BlogSection