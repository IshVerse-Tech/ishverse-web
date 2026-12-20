/**
 * Module: NephoHome
 * Context: See docs/design/DESIGN-SYSTEM.md (Product pages) — Nepho product pages.
 * Localized marketing page, canonical on the Nepho subdomain.
 * Exports: NephoHome
 */
import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { NephoLanding } from "@/components/nepho/landing";
import { nephoConfig } from "@/lib/nepho";
import { routing } from "@/i18n/routing";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "nepho" });
  const url = nephoConfig.url + (locale === "en" ? "/" : `/${locale}`);
  return withSocial(
    "nepho",
    {
      title: `IshNepho — ${t("title")}`,
      description: t("description"),
      icons: { icon: "/nepho/icon.png" },
      alternates: {
        canonical: url,
        languages: {
          ...Object.fromEntries(
            routing.locales.map((l) => [l, nephoConfig.url + (l === "en" ? "/" : `/${l}`)]),
          ),
          "x-default": `${nephoConfig.url}/`,
        },
      },
      openGraph: {
        title: "IshNepho",
        description: t("description"),
        url,
        siteName: "IshNepho",
        images: [{ url: `${nephoConfig.url}/nepho/icon.png`, width: 1024, height: 1024 }],
      },
      twitter: {
        card: "summary",
        title: "IshNepho",
        description: t("description"),
        images: [`${nephoConfig.url}/nepho/icon.png`],
      },
    },
    { locale: locale },
  );
}
export default async function NephoHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <NephoLanding />;
}
