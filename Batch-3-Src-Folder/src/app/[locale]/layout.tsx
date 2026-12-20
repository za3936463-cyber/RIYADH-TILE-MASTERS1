import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import {
  Manrope,
  Cormorant_Garamond,
  IBM_Plex_Sans_Arabic,
  Noto_Sans_Arabic,
} from "next/font/google";
import { routing, localeConfig, Locale } from "@/i18n/routing";
import { BUSINESS_INFO } from "@/data/site-config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgressBar } from "@/components/MotionPrimitives";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-arabic",
  display: "swap",
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-arabic",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = hasLocale(routing.locales, locale) ? locale : "en";
  const t = await getTranslations({ locale: safeLocale, namespace: "metadata" });

  return {
    metadataBase: new URL(BUSINESS_INFO.domain),
    title: {
      default: t("siteTitle"),
      template: "%s",
    },
    description: t("siteDescription"),
    openGraph: {
      type: "website",
      locale: safeLocale === "ar" ? "ar_SA" : safeLocale === "ur" ? "ur_PK" : "en_US",
      siteName: BUSINESS_INFO.brandName,
      title: t("siteTitle"),
      description: t("siteDescription"),
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const dir = localeConfig[locale as Locale].dir;

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: BUSINESS_INFO.brandName,
    alternateName: BUSINESS_INFO.arabicBrandName,
    url: `${BUSINESS_INFO.domain}/${locale}`,
    telephone: BUSINESS_INFO.phone,
    areaServed: {
      "@type": "City",
      name: "Riyadh",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Riyadh",
      addressCountry: "SA",
    },
  };

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${manrope.variable} ${cormorant.variable} ${ibmArabic.variable} ${notoArabic.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#101B29] font-sans selection:bg-[#C9A45C]/30 selection:text-[#101B29]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ScrollProgressBar />
          <CustomCursor />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingActions />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
