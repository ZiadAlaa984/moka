import Image from "next/image"
import { useTranslations } from "next-intl"
import { Leaf, Wheat, type LucideIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

/* -------------------------------------------------------------------------- */
/*  STATIC DATA – only things that aren't translatable text                   */
/* -------------------------------------------------------------------------- */

type DietTag = "vegan" | "glutenFree"

// Icon + theme per tag. Labels now come from translations (dietTags.*).
const DIET_TAG_STYLES: Record<DietTag, { icon: LucideIcon; className: string }> = {
  vegan: {
    icon: Leaf,
    className: "bg-primary/10 text-primary",
  },
  glutenFree: {
    icon: Wheat,
    className: "bg-secondary text-secondary-foreground",
  },
}

// Image src is a static asset URL, not text, so it stays here rather than in messages.
const SECTION_IMAGE_SRC =
  "https://framerusercontent.com/images/kP1MQngBtVbUXlBUbnbOQ0ASgs.jpg"

type MenuItem = {
  name: string
  description: string
  price: number
  tag?: DietTag
}

/* -------------------------------------------------------------------------- */
/*  COMPONENT                                                                 */
/* -------------------------------------------------------------------------- */

const formatPrice = (value: number) => `$${value.toFixed(2)}`

function DietIcon({ tag }: { tag: DietTag }) {
  const t = useTranslations("dietTags")
  const { icon: Icon, className } = DIET_TAG_STYLES[tag]
  const label = t(tag)

  return (
    <Tooltip>
      <TooltipTrigger>
        <span
          className={cn(
            "flex size-8 items-center justify-center rounded-full",
            className
          )}
          aria-label={label}
        >
          <Icon className="size-4" aria-hidden />
        </span>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

export type DessertsMenuProps = {
  /** Key into messages' "menuSections" namespace, e.g. "starters", "mains", "desserts". */
  sectionKey: string
  /** Which side the image card appears on. Defaults to "left". */
  imagePosition?: "left" | "right"
  /** Optional override so the component isn't locked to the messages array — pass your own list if needed. */
  items?: MenuItem[]
  className?: string
}

export function DessertsMenu({
  sectionKey,
  imagePosition = "left",
  items,
  className,
}: DessertsMenuProps) {
  const t = useTranslations(`menuSections.${sectionKey}`)
  const isRight = imagePosition === "right"

  // t.raw pulls the whole JSON array straight out of messages/{locale}.json,
  // so adding a section is just adding an entry under menuSections in that file.
  const menuItems = items ?? (t.raw("items") as MenuItem[])

  return (
    <section className={cn("mx-auto w-full max-w-6xl px-4 py-8", className)}>
      <TooltipProvider>
        <div
          className={cn(
            "grid gap-4",
            isRight ? "lg:grid-cols-[5fr_3fr]" : "lg:grid-cols-[3fr_5fr]"
          )}
        >
          {/* Image card */}
          <div
            className={cn(
              "relative min-h-[360px] overflow-hidden rounded-3xl border bg-muted lg:min-h-[600px]",
              // On large screens, flip order when the image should sit on the right.
              isRight && "lg:order-2"
            )}
          >
            <Image
              src={SECTION_IMAGE_SRC}
              alt={t("imageAlt")}
              fill
              priority
              sizes="(min-width: 1024px) 37vw, 100vw"
              className="object-cover"
            />
            <Badge
              variant="secondary"
              className="absolute left-5 top-5 rounded-full bg-primary/20 px-3 py-1 font-mono text-xs uppercase tracking-wide text-foreground backdrop-blur-sm hover:bg-primary/20"
            >
              {t("imageLabel")}
            </Badge>
          </div>

          {/* Menu card */}
          <div
            className={cn(
              "rounded-3xl border bg-card p-6 text-card-foreground sm:p-10",
              isRight && "lg:order-1"
            )}
          >
            <h2 className="mb-8 text-4xl font-medium tracking-tight">
              {t("title")}
            </h2>

            <ul className="flex flex-col gap-7">
              {menuItems.map((item) => (
                <li
                  key={item.name}
                  className="grid grid-cols-[1fr_auto] items-start gap-x-6 gap-y-2"
                >
                  <div className="min-w-0">
                    <h3 className="font-medium">{item.name}</h3>
                    <p className="mt-1.5 max-w-md text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <span className="font-medium">{formatPrice(item.price)}</span>
                    {item.tag && <DietIcon tag={item.tag} />}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </TooltipProvider>
    </section>
  )
}

export default DessertsMenu