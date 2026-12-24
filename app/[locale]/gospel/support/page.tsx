/**
 * Module: IshGospel Support
 * Context: See middleware.ts — served at gospel.ishverse.com/support, the
 * Support URL on the App Store listing
 * (ishgospel-docs/APP_STORE_SUBMISSION.md).
 *
 * Contact details and answers to common questions for the offline-first
 * iPhone and iPad app. No form: support is by email, so the page collects
 * nothing.
 *
 * Exports:
 *   metadata — page SEO metadata
 *   default  — GospelSupportPage
 */

import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";
import { GospelLegalPage, H2, P } from "@/components/gospel/legal-prose";
import { gospelConfig } from "@/lib/gospel";
import { ProductLink } from "@/components/product-link";

export const metadata: Metadata = withSocial("gospel", {
  title: "Support — IshGospel",
  description: "Get help with IshGospel: contact support and answers to common questions.",
  alternates: { canonical: `${gospelConfig.url}/support` },
});

const UPDATED = "December 24, 2026";
const SUPPORT = "support@ishverse.com";

const FAQ = [
  {
    id: "account",
    q: "Do I need an account?",
    a: "No. IshGospel works without signing in, and everything you create is stored on your device.",
  },
  {
    id: "new-phone",
    q: "How do I move my notes and journal to a new phone?",
    a: "Open Profile → Backup & restore and save a backup file to Files or iCloud Drive. On the new phone, install IshGospel, open the same screen and choose Restore from backup. Restoring replaces what is on that phone.",
  },
  {
    id: "offline",
    q: "Does it work offline?",
    a: "Yes. The King James Version, World English Bible and Berean Standard Bible are built in. Other translations need a connection the first time you open them.",
  },
  {
    id: "reminders",
    q: "My reminders don't arrive.",
    a: "Check that notifications are allowed for IshGospel in your device's Settings, and that Focus or Do Not Disturb isn't silencing them. Then set the reminder time again in the app.",
  },
  {
    id: "icon",
    q: "How do I change the app icon?",
    a: "Open Profile → Appearance → App Icon and pick one of the five designs. Its light and dark versions follow your Home Screen appearance.",
  },
  {
    id: "delete",
    q: "How do I delete my data?",
    a: "Deleting the app removes everything stored on your device. Backup files you saved are yours to delete.",
  },
];

export default async function GospelSupportPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <GospelLegalPage title="Support" updated={UPDATED}>
      <P>Questions, problems or ideas: email us and we&apos;ll get back to you.</P>

      <div className="mt-8 rounded-2xl border border-divider bg-surface p-6">
        <a
          href={`mailto:${SUPPORT}?subject=IshGospel%20support`}
          className="inline-flex h-[52px] items-center justify-center rounded-[26px] bg-accent px-7 font-semibold text-accent-on"
        >
          Email support
        </a>
        <p className="mt-4 text-sm text-fg-secondary">{SUPPORT}</p>
        <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
          Include your device, iOS version and the app version (Profile → About). Please don&apos;t
          send journal entries or prayers.
        </p>
      </div>

      <H2 id="faq">Common questions</H2>
      <div className="mt-2">
        {FAQ.map(({ id, q, a }) => (
          <section key={id} aria-labelledby={`faq-${id}`} className="border-b border-divider py-6">
            <h3 id={`faq-${id}`} className="text-lg font-semibold">
              {q}
            </h3>
            <P>{a}</P>
          </section>
        ))}
      </div>

      <H2 id="more">More</H2>
      <P>
        <ProductLink
          product="gospel"
          path="/privacy"
          className="text-accent underline-offset-4 hover:underline"
        >
          Privacy Policy
        </ProductLink>{" "}
        ·{" "}
        <ProductLink
          product="gospel"
          path="/terms"
          className="text-accent underline-offset-4 hover:underline"
        >
          Terms of Service
        </ProductLink>
      </P>
    </GospelLegalPage>
  );
}
