// app/[locale]/not-found.tsx  (localized 404 — rendered inside your existing layout,
// so it already has NextIntlClientProvider, Navbar01, FooterPage from the layout tree)
import { useTranslations } from "next-intl";

export default function LocaleNotFound() {
  const t = useTranslations("notFound"); // add this namespace to your messages files
  return (
    <div className="py-32 text-center">
      <h1 className="text-2xl font-semibold">{t("title")}</h1>
      <p className="text-muted-foreground mt-2">{t("description")}</p>
    </div>
  );
}