
"use client";
import { useLanguage } from "../../context/LanguageContext";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen py-12 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <section className="max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-3xl font-bold mb-4">{t("about.title")}</h1>
        <p className="text-lg">{t("about.description")}</p>
      </section>
    </main>
  );
}
