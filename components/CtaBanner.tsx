"use client";

import { useLanguage } from "@/lib/language";

export default function CtaBanner() {
  const { t } = useLanguage();

  return (
    <div className="cta-banner reveal">
      <h2>
        {t.ctaTitle1}
        <br />
        {t.ctaTitle2}
      </h2>
      <p>{t.ctaDesc}</p>
      <a href="#contact" className="btn-primary">
        {t.contactUsNow}
      </a>
    </div>
  );
}
