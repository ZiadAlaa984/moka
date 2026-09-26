import { useTranslations, useLocale } from "next-intl"

type LegalSection = {
  heading: string
  body: string
}

export function LegalPage({ namespace }: { namespace: "terms" | "privacy" }) {
  const t = useTranslations(namespace)
  const locale = useLocale()
  const sections = t.raw("sections") as LegalSection[]

  const updatedDate = new Intl.DateTimeFormat(locale, {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date("2026-01-01")) // swap for your actual last-updated date

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">
        {t("title")}
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {t("updated", { date: updatedDate })}
      </p>
      <p className="mt-6 text-muted-foreground">{t("intro")}</p>

      <div className="mt-10 space-y-8">
        {sections.map((section) => (
          <div key={section.heading}>
            <h2 className="text-lg font-semibold">{section.heading}</h2>
            <p className="mt-2 text-muted-foreground">{section.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}