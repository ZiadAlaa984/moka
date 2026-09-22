import { Cairo, Geist, Geist_Mono, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import "../globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { cn } from "@/lib/utils";
import { routing } from "@/i18n/routing";
import Navbar01 from "../navbar-01/page";
import FooterPage from "../footer-01/page";


const geistHeading = Geist({ subsets: ["latin"], variable: "--font-heading" });
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const fontMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-arabic" });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Enables static rendering for this locale.
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        inter.variable,
        geistHeading.variable,
        cairo.variable,
        locale === "ar" ? "[font-family:var(--font-arabic)]" : "font-sans"
      )}
    >
      <body>
        <NextIntlClientProvider>
          <ThemeProvider>
            <Navbar01 />
            {children}
            <FooterPage />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}