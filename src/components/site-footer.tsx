 "use client";

import { useLanguage } from "@/components/language-provider";
import { chromeCopy } from "@/lib/i18n";

export function SiteFooter() {
  const { locale } = useLanguage();

  return <footer>{chromeCopy[locale].footer}</footer>;
}
