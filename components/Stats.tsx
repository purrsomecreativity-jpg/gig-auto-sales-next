"use client";

import { useLanguage } from "@/lib/language";

export default function Stats() {
  const { t } = useLanguage();

  return (
    <section className="stats reveal">
      <div className="stat">
        <div className="stat-number">500+</div>
        <div className="stat-label">{t.vehiclesSold}</div>
      </div>
      <div className="stat">
        <div className="stat-number">FL</div>
        <div className="stat-label">{t.basedInFlorida}</div>
      </div>
      <div className="stat">
        <div className="stat-number">24/7</div>
        <div className="stat-label">{t.inventoryAccess}</div>
      </div>
    </section>
  );
}
