/**
 * Module: Story
 * Context: See DESIGN.md §10 — the company timeline, placed after the
 * Philosophy band (which explains the name). Dates come from when each
 * product's first repository was created. Localized.
 *
 * Exports:
 *   Story — server component
 */

import { useTranslations } from "next-intl";
import { Section } from "../ui/section";
import { Reveal } from "../reveal";

const MILESTONES = ["m1", "m2", "m3", "m4", "m5"] as const;

export function Story() {
  const t = useTranslations("company.story");

  return (
    <Section id="journey" className="py-14 sm:py-24 md:py-32">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-wider text-fg-secondary">
          {t("eyebrow")}
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl md:text-5xl">
          {t("heading")}
        </h2>
      </Reveal>

      <ol className="mt-12 max-w-2xl border-l border-divider">
        {MILESTONES.map((m, i) => (
          <li key={m} className="relative pb-10 pl-8 last:pb-0">
            <span
              aria-hidden
              className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent"
            />
            <Reveal delay={i * 60}>
              <p className="text-xs font-semibold uppercase tracking-wider text-fg-secondary">
                {t(`${m}.date`)}
              </p>
              <h3 className="mt-1 text-xl font-semibold">{t(`${m}.title`)}</h3>
              <p className="mt-2 text-base leading-relaxed text-fg-secondary">{t(`${m}.body`)}</p>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal>
        <p className="mt-12 max-w-2xl text-lg font-semibold">{t("closing")}</p>
      </Reveal>
    </Section>
  );
}
