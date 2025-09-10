"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

const translations = {
  fr: {
    navbar: {
      home: "Accueil",
      services: "Services",
      projects: "Projets",
      about: "À propos",
      contact: "Contact",
    },
    footer: {
      about: "À propos",
      services: "Services",
      contact: "Contact",
      rights: "Tous droits réservés © Altea Group",
    },
    home: {
      heroTitle: "Bienvenue chez Altea Group",
      heroSubtitle:
        "Votre partenaire de confiance dans l'immobilier, la construction, l'agronomie et l'import/export",
      heroButton: "Découvrir nos services",
      servicesTitle: "Nos Services",
      servicesDescription:
        "Nous offrons une gamme complète de services adaptés à vos besoins professionnels.",
      aboutTitle: "À propos de nous",
      aboutDescription:
        "Altea Group est une entreprise innovante qui accompagne ses clients dans divers secteurs clés.",
      contactTitle: "Contactez-nous",
      contactDescription: "Vous avez un projet ? Parlons-en ensemble.",
    },
    services: {
      title: "Nos Services",
      realEstate: "Immobilier",
      realEstateDesc: "Découvrez nos solutions immobilières adaptées à vos besoins.",
      construction: "Construction",
      constructionDesc: "Des projets de construction réalisés avec expertise et fiabilité.",
      agronomy: "Agronomie",
      agronomyDesc: "Des solutions agricoles modernes et durables.",
      importExport: "Import/Export",
      importExportDesc: "Faciliter vos échanges internationaux en toute sécurité.",
    },
    servicePages: {
      realEstate: {
        title: "Immobilier",
        description:
          "Nous vous accompagnons dans l'achat, la vente et la gestion de vos biens immobiliers avec professionnalisme et transparence.",
      },
      construction: {
        title: "Construction",
        description:
          "Nous réalisons vos projets de construction avec des normes de qualité élevées et une expertise reconnue.",
      },
      agronomy: {
        title: "Agronomie",
        description:
          "Nous proposons des solutions agricoles modernes et durables pour améliorer vos rendements.",
      },
      importExport: {
        title: "Import/Export",
        description:
          "Nous facilitons vos échanges commerciaux internationaux avec fiabilité et sécurité.",
      },
      contactButton: "Contactez-nous",
    },
    about: {
      title: "À propos de nous",
      description:
        "Altea Group est une entreprise innovante active dans l'immobilier, la construction, l'agronomie et l'import/export.",
    },
    projects: {
      title: "Nos projets",
      description:
        "Découvrez quelques-unes de nos réalisations et collaborations réussies.",
    },
    contactPage: {
      title: "Contactez-nous",
      description:
        "Remplissez le formulaire ci-dessous pour discuter de votre projet avec notre équipe.",
    },
  },
  en: {
    navbar: {
      home: "Home",
      services: "Services",
      projects: "Projects",
      about: "About",
      contact: "Contact",
    },
    footer: {
      about: "About",
      services: "Services",
      contact: "Contact",
      rights: "All rights reserved © Altea Group",
    },
    home: {
      heroTitle: "Welcome to Altea Group",
      heroSubtitle:
        "Your trusted partner in real estate, construction, agronomy and import/export",
      heroButton: "Discover our services",
      servicesTitle: "Our Services",
      servicesDescription:
        "We offer a complete range of services tailored to your professional needs.",
      aboutTitle: "About us",
      aboutDescription:
        "Altea Group is an innovative company supporting its clients across key industries.",
      contactTitle: "Contact us",
      contactDescription: "Do you have a project? Let's talk about it.",
    },
    services: {
      title: "Our Services",
      realEstate: "Real Estate",
      realEstateDesc:
        "Discover our real estate solutions tailored to your needs.",
      construction: "Construction",
      constructionDesc:
        "Construction projects carried out with expertise and reliability.",
      agronomy: "Agronomy",
      agronomyDesc: "Modern and sustainable agricultural solutions.",
      importExport: "Import/Export",
      importExportDesc: "Facilitating your international trade securely.",
    },
    servicePages: {
      realEstate: {
        title: "Real Estate",
        description:
          "We support you in buying, selling, and managing real estate with professionalism and transparency.",
      },
      construction: {
        title: "Construction",
        description:
          "We carry out your construction projects with high-quality standards and recognized expertise.",
      },
      agronomy: {
        title: "Agronomy",
        description:
          "We provide modern and sustainable agricultural solutions to improve your yields.",
      },
      importExport: {
        title: "Import/Export",
        description:
          "We facilitate your international trade exchanges with reliability and security.",
      },
      contactButton: "Contact us",
    },
    about: {
      title: "About us",
      description:
        "Altea Group is an innovative company operating in real estate, construction, agronomy and import/export.",
    },
    projects: {
      title: "Our Projects",
      description:
        "Discover some of our successful projects and collaborations.",
    },
    contactPage: {
      title: "Contact us",
      description:
        "Fill out the form below to discuss your project with our team.",
    },
  },
};

const LanguageContext = createContext(undefined);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("fr");

  // 🔹 Récupération depuis localStorage au montage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("altea-lang");
      if (saved) setLang(saved);
    } catch (e) {
      console.error("Erreur accès localStorage:", e);
    }
  }, []);

  // 🔹 Sauvegarde à chaque changement
  useEffect(() => {
    try {
      localStorage.setItem("altea-lang", lang);
    } catch (e) {
      console.error("Erreur sauvegarde localStorage:", e);
    }
  }, [lang]);

  // 🔹 Fonction traduction clé par clé
  const t = (key) => {
    if (!key) return "";
    const parts = key.split(".");
    let cur = translations[lang] || {};
    for (let p of parts) {
      if (cur[p] === undefined) return key; // 🔸 fallback clé brute
      cur = cur[p];
    }
    return cur;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}

export default LanguageContext;
