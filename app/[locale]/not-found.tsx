// app/[locale]/not-found.tsx
import { useTranslations } from "next-intl";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <section className="mx-auto flex min-h-[60vh]  max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-sm uppercase tracking-wide text-muted-foreground">
        404
      </p>
      <h1 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">
        {t("title")}
      </h1>
      <p className="mt-4 text-muted-foreground">{t("description")}</p>
      <Button  size="lg" className="mt-8 rounded-full">
        <Link href="/">{t("backHome")}</Link>
      </Button>
    </section>
  );
}