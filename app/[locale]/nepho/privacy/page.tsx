/**
 * Module: NephoPrivacy
 * Context: See docs/design/DESIGN-SYSTEM.md (Product pages) — IshNepho product pages.
 * Localized policy for the native iPhone, iPad and Mac apps.
 * Exports: NephoPrivacy
 */
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { nephoConfig } from "@/lib/nepho";
import { withSocial } from "@/lib/seo";

type Section = { title: string; body: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "nepho" });
  return withSocial(
    "nepho",
    {
      title: `IshNepho — ${t("policy.title")}`,
      description: t("privacyBody"),
      alternates: {
        canonical: `${nephoConfig.url}${locale === "en" ? "" : `/${locale}`}/privacy`,
        languages: {},
      },
    },
    { locale },
  );
}

export default async function NephoPrivacy({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("nepho");
  const sections = t.raw("policy.sections") as Section[];
  return (
    <main id="main" className="mx-auto max-w-3xl px-6 py-24">
      <p className="text-sm text-accent-text">IshNepho · iPhone, iPad, Mac</p>
      <h1 className="mt-4 text-4xl font-bold">{t("policy.title")}</h1>
      <p className="mt-4 text-sm text-fg-secondary">{t("policy.updated")}</p>
      <div className="mt-12 space-y-10">
        {sections.map(({ title, body }) => (
          <section key={title}>
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="mt-3 leading-relaxed text-fg-secondary">{body}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
