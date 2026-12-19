/**
 * Module: NephoPrivacy
 * Context: See docs/design/DESIGN-SYSTEM.md (Product pages) — IshNepho product pages.
 * English policy for the native iOS app; web app is explicitly outside this scope.
 * Exports: NephoPrivacy
 */
import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial("nepho", {
  title: "IshNepho — Privacy policy",
  description:
    "How the IshNepho iOS app handles focus records, Screen Time access, notifications and support requests.",
  alternates: {
    canonical: "https://nepho.ishverse.com/privacy",
    languages: {
      en: "https://nepho.ishverse.com/privacy",
      "x-default": "https://nepho.ishverse.com/privacy",
    },
  },
});
const sections = [
  [
    "Scope",
    "This policy describes the IshNepho app for iPhone and iPad, provided under the IshVerse brand, including its Screen Time extension. The app is in development. This marketing website is hosted on Vercel, which processes requests and technical connection information to deliver the site.",
  ],
  [
    "Records on your device",
    "IshNepho stores your focus sessions on your device: the tasks, Return Lines and parked thoughts you write, the intention and protection level you choose, session times and returns, your optional answers about progress and how you feel, your app profiles, your introduction answers and your settings. No account is required. The app has no network features, does not send these records to IshVerse or anyone else, and does not include advertising or analytics SDKs. Device backups may include app data according to your Apple settings.",
  ],
  [
    "Screen Time access",
    "App blocking is optional and uses Apple’s Screen Time frameworks. IshNepho asks for this permission only when you turn protection on. The apps you choose are represented by private tokens issued by Apple; the app does not convert them into app names. IshNepho does not collect or transmit your app usage or Screen Time history. The selection and the current protection state stay on your device, shared between the app and its Screen Time extension.",
  ],
  [
    "Notifications",
    "Reminders are optional, scheduled on your device and permission is requested only when you turn one on. Reminder text never includes your task. You can manage notification permissions in iPhone Settings.",
  ],
  [
    "Diagnostics",
    "The app writes limited technical entries, such as an event type, protection level and error code, to the system log on your device. They do not include your tasks, Return Lines or app selections, and IshNepho does not send them anywhere.",
  ],
  [
    "Deleting your data",
    "You can delete individual sessions or all session history in the app. Reset IshNepho deletes history, app profiles, your app selection and settings, and removes restrictions. Reset does not turn off Screen Time access, which has its own control in the app, and does not change Apple’s own Screen Time records. Deleting the app removes its local data.",
  ],
  [
    "Contacting support",
    "If you email support@ishverse.com, we receive your email address, message and any attachments you choose to send. We use that information to respond to your request. Please do not send screenshots of your Screen Time data or the text of your tasks. You may contact us to request deletion of support correspondence, subject to any applicable retention requirements.",
  ],
  [
    "Changes and questions",
    "We will update this page when the app’s data practices change. For questions about this policy, contact support@ishverse.com.",
  ],
];
export default function NephoPrivacy() {
  return (
    <main id="main" lang="en" className="mx-auto max-w-3xl px-6 py-24">
      <p className="text-sm text-accent-text">IshNepho · iOS</p>
      <h1 className="mt-4 text-4xl font-bold">Privacy policy</h1>
      <p className="mt-4 text-sm text-fg-secondary">
        Last updated: December 19, 2026 · This policy is provided in English.
      </p>
      <div className="mt-12 space-y-10">
        {sections.map(([title, body]) => (
          <section key={title}>
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="mt-3 leading-relaxed text-fg-secondary">{body}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
