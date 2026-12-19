/**
 * Module: NephoLayout
 * Context: See docs/design/DESIGN-SYSTEM.md (Product pages) — Nepho product pages.
 * Product shell; pages supply their own metadata.
 * Exports: NephoLayout
 */
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NephoShell } from "@/components/nepho/shell";
// Product favicon for every Nepho page (support/privacy included).
export const metadata: Metadata = {
  icons: { icon: "/nepho/icon.png", apple: "/nepho/icon.png" },
};

export default async function NephoLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <NephoShell>{children}</NephoShell>;
}
