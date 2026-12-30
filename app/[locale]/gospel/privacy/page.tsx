/**
 * Module: IshGospel Privacy Policy
 * Context: See middleware.ts — served at gospel.ishverse.com/privacy, the
 * Privacy Policy URL on the store listings
 * (ishgospel-docs/APP_STORE_SUBMISSION.md).
 *
 * Product-specific privacy policy for the IshGospel app. The current app
 * works without an account and collects no data; the
 * account section describes what changes if a user creates one where that
 * is offered. The company-wide policy at ishverse.com/privacy also applies.
 *
 * Exports:
 *   metadata — page SEO metadata
 *   default  — GospelPrivacyPage
 */

import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";
import { GospelLegalPage, H2, H3, P, UL } from "@/components/gospel/legal-prose";
import { gospelConfig } from "@/lib/gospel";

export const metadata: Metadata = withSocial("gospel", {
  title: "Privacy Policy — IshGospel",
  description:
    "IshGospel keeps what you write on your device. No account, no ads, no tracking. What the app does with your information.",
  alternates: { canonical: `${gospelConfig.url}/privacy` },
});

const UPDATED = "December 30, 2026";
const SUPPORT = "support@ishverse.com";

const SUMMARY = [
  { title: "No account needed", body: "Read, pray and journal without signing in." },
  { title: "Stays on your device", body: "Notes, prayers and journal entries live on your phone." },
  { title: "No ads, no tracking", body: "No analytics or advertising in the app. Nothing sold." },
];

const link = "text-accent underline-offset-4 hover:underline";

function Mail() {
  return (
    <a href={`mailto:${SUPPORT}`} className={link}>
      {SUPPORT}
    </a>
  );
}

export default async function GospelPrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <GospelLegalPage title="Privacy Policy" updated={UPDATED}>
      <P>
        IshGospel is built by IshVerse. This policy explains what the IshGospel app and this website
        (gospel.ishverse.com) do with your information, and the choices you have.
      </P>

      <ul className="mt-8 grid gap-3 sm:grid-cols-3" aria-label="Privacy at a glance">
        {SUMMARY.map(({ title, body }) => (
          <li key={title} className="rounded-2xl border border-divider bg-surface p-5">
            <p className="font-semibold text-fg">{title}</p>
            <p className="mt-2 text-sm leading-relaxed text-fg-secondary">{body}</p>
          </li>
        ))}
      </ul>

      <H2 id="on-device">Using IshGospel without an account</H2>
      <P>
        The IshGospel app for iPhone, iPad and Android works without an account. Used this way, it
        collects no personal data: nothing you create is sent to IshVerse, and we keep no server
        copy of it.
      </P>
      <P>
        Highlights, notes, reading progress and plans, journal entries, prayer logs, streaks, goals,
        habits and your settings are stored in the app&apos;s private storage on your device. Your
        device may include that storage in your own backups, such as iCloud or Google backups, under
        your Apple or Google account and their terms.
      </P>

      <H2 id="third-parties">When the app contacts other services</H2>
      <P>
        Six Bibles in English, Spanish, French and Portuguese are built into the app and need no
        connection. The app contacts other services when you:
      </P>
      <UL>
        <li>
          <strong className="text-fg">Download another translation</strong> — public-domain texts
          come from bible-api.com, bolls.life or getbible.net. They receive the chapter requested
          and, like any website, your IP address.
        </li>
        <li>
          <strong className="text-fg">Stream audio</strong> — if you add your own Digital Bible
          Platform key, audio streams from Faith Comes By Hearing using that key.
        </li>
        <li>
          <strong className="text-fg">Support IshGospel</strong> — gifts are optional. The App Store
          or Google Play provides the prices and takes the payment under its own terms. We never
          receive your card or bank details; the store shows us a record of the order, such as its
          date, amount and country.
        </li>
        <li>
          <strong className="text-fg">Open a link</strong> — such as this page or a source
          attribution, which opens in your browser.
        </li>
      </UL>
      <P>
        These services handle requests under their own privacy policies. The app sends them nothing
        you have written or recorded, and it contains no advertising, analytics, crash-reporting or
        tracking code.
      </P>

      <H2 id="permissions">Permissions</H2>
      <UL>
        <li>
          <strong className="text-fg">Notifications</strong> — reminders are scheduled on your
          device at the times you choose, not sent from a server.
        </li>
        <li>
          <strong className="text-fg">Photos</strong> — used to save a verse image you create to
          your library, when you ask.
        </li>
        <li>
          <strong className="text-fg">Face ID, Touch ID, fingerprint or passcode</strong> — used
          only if you turn on the habit lock. Your device does the check; the app never sees your
          face or fingerprint.
        </li>
      </UL>
      <P>You can change these at any time in your device&apos;s Settings.</P>

      <H2 id="backups">Backups</H2>
      <P>
        Backup &amp; restore writes your data to a file you save wherever you choose, such as Files
        or iCloud Drive. We never receive it. Keep it private: anyone with the file can read it.
      </P>

      <H2 id="spiritual-content">The nature of your content</H2>
      <P>
        Journals, prayers and reading activity may reflect your religious beliefs. We treat all such
        content as private. It is never used for advertising, never used to profile you, and never
        sold or shared for commercial purposes.
      </P>

      <H2 id="accounts">If you create an account</H2>
      <P>
        Where IshGospel offers accounts, for cloud sync and communities, signing in is optional. If
        you create one, we also process:
      </P>
      <UL>
        <li>
          <strong className="text-fg">Account information</strong> — your name, email address, and
          password, stored only as an Argon2id hash. If you sign in with Google, we receive your
          name, email and profile photo from Google instead.
        </li>
        <li>
          <strong className="text-fg">Profile photo</strong> — optional, if you upload one.
        </li>
        <li>
          <strong className="text-fg">Content you sync</strong> — the items listed above, so they
          appear on your other devices, and anything you post in a community.
        </li>
        <li>
          <strong className="text-fg">Community information</strong> — the communities you join,
          your role in them, and invitations you send or receive.
        </li>
        <li>
          <strong className="text-fg">Technical information</strong> — device and app version, and
          server logs (including IP addresses) used for security, rate limiting and debugging.
        </li>
      </UL>
      <P>
        Journals and prayer logs stay visible only to your account; community posts are visible to
        that community only. We use this information to run the service, keep your account secure,
        send transactional email (verification, password resets, security alerts) and answer support
        requests. We do not send marketing email.
      </P>
      <H3>Where account data lives</H3>
      <UL>
        <li>
          <strong className="text-fg">Railway</strong> — application and database hosting.
        </li>
        <li>
          <strong className="text-fg">Amazon Web Services (S3)</strong> — profile and community
          images.
        </li>
        <li>
          <strong className="text-fg">Resend</strong> — transactional email delivery.
        </li>
        <li>
          <strong className="text-fg">Google</strong> — only if you choose to sign in with Google.
        </li>
      </UL>
      <P>Account data is encrypted in transit (HTTPS/TLS).</P>

      <H2 id="retention">Retention and deletion</H2>
      <P>
        On-device data stays until you delete it or uninstall the app. Uninstalling removes it,
        apart from copies in your own device backups or backup files.
      </P>
      <P>
        Account data is kept while your account is active. You can delete your account and all
        associated data in the app (Profile → Privacy → Delete My Account) or by emailing <Mail />.
        We process deletion requests within 30 days.
      </P>

      <H2 id="rights">Your rights</H2>
      <P>
        You can access, correct, export or delete your information. On-device data is under your
        control in the app. For account data, or anything else, email <Mail />.
      </P>

      <H2 id="website">This website</H2>
      <P>
        Vercel hosts gospel.ishverse.com and processes requests and connection information to serve
        and secure the pages. Vercel Web Analytics helps us understand traffic, such as pages
        visited, referring sites and general browser, device and region information; it is separate
        from the app. Your language preference may be stored in a cookie. If you join the waitlist,
        we keep your email address only to tell you when the app is available in your store, and
        delete it on request. See{" "}
        <a className={link} href="https://vercel.com/legal/privacy-policy">
          Vercel&apos;s Privacy Policy
        </a>
        .
      </P>

      <H2 id="children">Children</H2>
      <P>
        IshGospel is not directed at children under 13, and accounts are not available to them. If
        you believe a child has created an account, contact us and we will delete it.
      </P>

      <H2 id="changes">Changes to this policy</H2>
      <P>
        When this policy changes, we update this page and the date at the top. For material changes
        we will also tell you in the app.
      </P>

      <H2 id="contact">Contact</H2>
      <P>
        IshVerse — questions about privacy: <Mail />
      </P>
    </GospelLegalPage>
  );
}
