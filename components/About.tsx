"use client";

import { useLanguage } from "@/lib/language";

export default function About() {
  const { t } = useLanguage();

  return (
    <section className="about" id="about">
      <div className="reveal">
        <div className="about-label">{t.whoWeAre}</div>
        <h2>
          {t.aboutTitle1}
          <br />
          {t.aboutTitle2}
        </h2>
        <p>{t.aboutDesc}</p>
      </div>
      <div className="about-features reveal">
        <div className="feature-card">
          <div className="feature-icon">
            <svg viewBox="0 0 24 24">
              <path
                d="M9 17H5a2 2 0 01-2-2V5a2 2 0 012-2h4m6 14h4a2 2 0 002-2V5a2 2 0 00-2-2h-4m-6 9l3 3 3-3m-3-9v12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h3>{t.volumePricing}</h3>
          <p>{t.volumePricingDesc}</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">
            <svg viewBox="0 0 24 24">
              <path
                d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h3>{t.trustedSource}</h3>
          <p>{t.trustedSourceDesc}</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">
            <svg viewBox="0 0 24 24">
              <path
                d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h3>{t.fastTurnaround}</h3>
          <p>{t.fastTurnaroundDesc}</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <path
                d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h3>{t.exportReady}</h3>
          <p>{t.exportReadyDesc}</p>
        </div>
      </div>
    </section>
  );
}
