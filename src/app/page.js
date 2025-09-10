
"use client";
import Hero from "../components/Hero";
import Section from "../components/Section";
import { useLanguage } from "../context/LanguageContext";

export default function Home() {
  const { t } = useLanguage();

  return (
    <main className="flex flex-col">
      {/* Hero Section */}
      <Hero 
        title={t("home.heroTitle")} 
        subtitle={t("home.heroSubtitle")} 
        buttonText={t("home.heroButton")} 
      />

      {/* Services Section */}
      <Section 
        id="services" 
        title={t("home.servicesTitle")}
        description={t("home.servicesDescription")}
      />

      {/* About Section */}
      <Section 
        id="about" 
        title={t("home.aboutTitle")}
        description={t("home.aboutDescription")}
      />

      {/* Contact Section */}
      <Section 
        id="contact" 
        title={t("home.contactTitle")}
        description={t("home.contactDescription")}
      />
    </main>
  );
}
