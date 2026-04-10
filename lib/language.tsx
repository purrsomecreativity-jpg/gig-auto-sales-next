"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Lang = "en" | "es";

const translations = {
  en: {
    // Nav
    about: "About",
    services: "Services",
    contact: "Contact",
    getInTouch: "Get in touch",
    // Hero
    badge: "Professional Auto Service",
    heroSub: "Expert auto repair and maintenance for all makes and models in Florida.",
    requestInventory: "Book appointment",
    learnMore: "Learn more",
    // Stats
    vehiclesSold: "Cars repaired",
    basedInFlorida: "Based in Florida",
    inventoryAccess: "Customer support",
    // About
    whoWeAre: "Who we are",
    aboutTitle1: "YOUR TRUSTED",
    aboutTitle2: "AUTO MECHANIC",
    aboutDesc: "Hector Auto Repair provides professional auto repair and maintenance services. We deliver honest diagnostics, quality parts, and reliable workmanship to keep your vehicle running at its best.",
    volumePricing: "FAIR PRICING",
    volumePricingDesc: "Transparent and competitive rates on all repair and maintenance services.",
    trustedSource: "CERTIFIED MECHANICS",
    trustedSourceDesc: "Experienced technicians with expertise across all makes and models.",
    fastTurnaround: "FAST TURNAROUND",
    fastTurnaroundDesc: "Same-day repairs and quick diagnostics to get you back on the road.",
    exportReady: "ALL MAKES & MODELS",
    exportReadyDesc: "From routine oil changes to full engine rebuilds, we handle it all.",
    // Services
    whatWeDo: "What we do",
    ourServices: "OUR SERVICES",
    wholesaleInventory: "ENGINE & TRANSMISSION",
    wholesaleInventoryDesc: "Complete engine diagnostics, repairs, rebuilds, and transmission services for all vehicle types.",
    dealerToDealer: "BRAKE & SUSPENSION",
    dealerToDealerDesc: "Brake pad replacement, rotor resurfacing, shock absorbers, and full suspension system repairs.",
    exportFleet: "A/C & ELECTRICAL",
    exportFleetDesc: "Air conditioning repair, battery replacement, alternator service, and full electrical diagnostics.",
    // CTA
    ctaTitle1: "NEED A",
    ctaTitle2: "RELIABLE MECHANIC?",
    ctaDesc: "Get in touch for a free estimate on your next repair or maintenance service.",
    contactUsNow: "Contact us now",
    // Contact
    contactTitle: "CONTACT",
    phone: "PHONE",
    email: "EMAIL",
    location: "LOCATION",
    hours: "HOURS",
    hoursValue: "Mon - Sat: 9 AM — 6 PM",
    // Footer
    footerRights: "Hector Auto Repair. All rights reserved.",
    designedBy: "Designed by",
  },
  es: {
    // Nav
    about: "Nosotros",
    services: "Servicios",
    contact: "Contacto",
    getInTouch: "Contáctanos",
    // Hero
    badge: "Servicio Automotriz Profesional",
    heroSub: "Reparación y mantenimiento experto para todas las marcas y modelos en Florida.",
    requestInventory: "Agendar cita",
    learnMore: "Más información",
    // Stats
    vehiclesSold: "Autos reparados",
    basedInFlorida: "Ubicados en Florida",
    inventoryAccess: "Atención al cliente",
    // About
    whoWeAre: "Quiénes somos",
    aboutTitle1: "TU MECÁNICO",
    aboutTitle2: "DE CONFIANZA",
    aboutDesc: "Hector Auto Repair ofrece servicios profesionales de reparación y mantenimiento automotriz. Brindamos diagnósticos honestos, piezas de calidad y mano de obra confiable para mantener tu vehículo en óptimas condiciones.",
    volumePricing: "PRECIOS JUSTOS",
    volumePricingDesc: "Tarifas transparentes y competitivas en todos los servicios de reparación y mantenimiento.",
    trustedSource: "MECÁNICOS CERTIFICADOS",
    trustedSourceDesc: "Técnicos experimentados con experiencia en todas las marcas y modelos.",
    fastTurnaround: "ENTREGA RÁPIDA",
    fastTurnaroundDesc: "Reparaciones el mismo día y diagnósticos rápidos para que vuelvas a la carretera.",
    exportReady: "TODAS LAS MARCAS",
    exportReadyDesc: "Desde cambios de aceite rutinarios hasta reconstrucciones completas de motor, lo hacemos todo.",
    // Services
    whatWeDo: "Lo que hacemos",
    ourServices: "NUESTROS SERVICIOS",
    wholesaleInventory: "MOTOR Y TRANSMISIÓN",
    wholesaleInventoryDesc: "Diagnóstico completo de motor, reparaciones, reconstrucciones y servicios de transmisión para todo tipo de vehículos.",
    dealerToDealer: "FRENOS Y SUSPENSIÓN",
    dealerToDealerDesc: "Reemplazo de pastillas de freno, rectificación de rotores, amortiguadores y reparaciones del sistema de suspensión.",
    exportFleet: "A/C Y ELÉCTRICO",
    exportFleetDesc: "Reparación de aire acondicionado, reemplazo de batería, servicio de alternador y diagnósticos eléctricos completos.",
    // CTA
    ctaTitle1: "¿NECESITAS UN",
    ctaTitle2: "MECÁNICO CONFIABLE?",
    ctaDesc: "Contáctanos para un presupuesto gratuito en tu próxima reparación o servicio de mantenimiento.",
    contactUsNow: "Contáctanos ahora",
    // Contact
    contactTitle: "CONTACTO",
    phone: "TELÉFONO",
    email: "CORREO",
    location: "UBICACIÓN",
    hours: "HORARIO",
    hoursValue: "Lun - Sáb: 9 AM — 6 PM",
    // Footer
    footerRights: "Hector Auto Repair. Todos los derechos reservados.",
    designedBy: "Diseñado por",
  },
};

const LanguageContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (typeof translations)["en"];
}>({
  lang: "en",
  setLang: () => {},
  t: translations.en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
