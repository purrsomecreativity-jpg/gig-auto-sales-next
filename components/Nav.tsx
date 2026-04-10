"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/language";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={scrolled ? "scrolled" : ""}>
      <div className="nav-logo">
        HECTOR <span>AUTO</span> REPAIR
      </div>
      <div className="nav-links">
        <a href="#about">{t.about}</a>
        <a href="#services">{t.services}</a>
        <a href="#contact">{t.contact}</a>
        <button
          className="lang-toggle"
          onClick={() => setLang(lang === "en" ? "es" : "en")}
        >
          {lang === "en" ? "ES" : "EN"}
        </button>
        <a href="#contact" className="nav-cta">
          {t.getInTouch}
        </a>
      </div>
    </nav>
  );
}
