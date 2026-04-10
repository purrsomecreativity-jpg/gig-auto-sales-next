"use client";

import { useLanguage } from "@/lib/language";

export default function Services() {
  const { t } = useLanguage();

  return (
    <section className="services" id="services">
      <div className="section-header reveal">
        <div className="about-label">{t.whatWeDo}</div>
        <h2>{t.ourServices}</h2>
      </div>
      <div className="services-grid reveal">
        <div className="service-item">
          <div className="service-num">01</div>
          <h3>{t.wholesaleInventory}</h3>
          <p>{t.wholesaleInventoryDesc}</p>
        </div>
        <div className="service-item">
          <div className="service-num">02</div>
          <h3>{t.dealerToDealer}</h3>
          <p>{t.dealerToDealerDesc}</p>
        </div>
        <div className="service-item">
          <div className="service-num">03</div>
          <h3>{t.exportFleet}</h3>
          <p>{t.exportFleetDesc}</p>
        </div>
      </div>
    </section>
  );
}
