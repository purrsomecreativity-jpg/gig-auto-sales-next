"use client";

import { useLanguage } from "@/lib/language";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section className="contact" id="contact">
      <div className="section-header reveal">
        <div className="about-label">{t.getInTouch}</div>
        <h2>{t.contactTitle}</h2>
      </div>
      <div className="contact-grid reveal">
        <div className="contact-item">
          <h3>{t.phone}</h3>
          <p>x</p>
        </div>
        <div className="contact-item">
          <h3>{t.email}</h3>
          <p>x</p>
        </div>
        <div className="contact-item">
          <h3>{t.location}</h3>
          <p>Winter Park, FL</p>
        </div>
        <div className="contact-item">
          <h3>{t.hours}</h3>
          <p>{t.hoursValue}</p>
        </div>
      </div>
    </section>
  );
}
