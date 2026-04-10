"use client";

import { useLanguage } from "@/lib/language";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer>
      <p>&copy; 2026 {t.footerRights}</p>
      <p className="credit">
        {t.designedBy}{" "}
        <a href="https://purrsomecreate.com" target="_blank" rel="noopener noreferrer">
          Purrsome&trade;
        </a>
      </p>
    </footer>
  );
}
