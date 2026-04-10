"use client";

import { HeroGeometric } from "@/components/ui/shape-landing-hero";
import { useLanguage } from "@/lib/language";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <div className="relative">
      <HeroGeometric
        badge={t.badge}
        title1="HECTOR AUTO"
        title2="REPAIR"
        description={t.heroSub}
      />
      <div className="hero-overlay">
        <div className="hero-cta-group">
          <a href="#contact" className="btn-primary">
            {t.requestInventory}
          </a>
          <a href="#about" className="btn-secondary">
            {t.learnMore}
          </a>
        </div>
      </div>
    </div>
  );
}
