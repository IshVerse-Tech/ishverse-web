/**
 * Module: BloomHome
 * Context: See docs/design/DESIGN-SYSTEM.md (Product pages) — product pages.
 * Localized marketing page, canonical on the Bloom subdomain, with
 * structured data linking the game to its App Store listing and profiles.
 * Exports: generateMetadata, BloomHome
 */
import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BloomLanding } from "@/components/bloom/landing";
import { bloomConfig } from "@/lib/bloom";
import { siteConfig } from "@/lib/site";
import { routing } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "bloom" });
  const url = bloomConfig.url + (locale === "en" ? "/" : `/${locale}`);
  const image = `${bloomConfig.url}/bloom/og.jpg`;
  return withSocial(
    "bloom",
    {
      title: `IshBloom — ${t("title")}`,
      description: t("description"),
      alternates: {
        canonical: url,
        languages: {
          ...Object.fromEntries(
            routing.locales.map((l) => [l, bloomConfig.url + (l === "en" ? "/" : `/${l}`)]),
          ),
          "x-default": `${bloomConfig.url}/`,
        },
      },
      openGraph: {
        title: "IshBloom",
        description: t("description"),
        url,
        siteName: "IshBloom",
        images: [{ url: image, width: 1200, height: 630, alt: "IshBloom" }],
      },
      twitter: {
        card: "summary_large_image",
        title: "IshBloom",
        description: t("description"),
        images: [image],
      },
    },
    { locale: locale },
  );
}

export default async function BloomHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "bloom" });
  const gameJsonLd = {
    "@context": "https://schema.org",
    "@type": ["VideoGame", "MobileApplication"],
    name: bloomConfig.name,
    description: t("description"),
    url: bloomConfig.url,
    image: `${bloomConfig.url}/bloom/og.jpg`,
    applicationCategory: "GameApplication",
    genre: "Puzzle",
    gamePlatform: ["iPhone", "iPad"],
    operatingSystem: "iOS 15.0 or later, iPadOS 15.0 or later",
    installUrl: bloomConfig.appStore,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD", url: bloomConfig.appStore },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    sameAs: [bloomConfig.appStore, ...Object.values(bloomConfig.social)],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gameJsonLd) }}
      />
      <BloomLanding />
    </>
  );
}
