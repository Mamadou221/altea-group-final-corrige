"use client";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 p-6 text-center">
      <div className="flex justify-center gap-6 mb-4">
        <a href="/about" className="hover:underline">{t("footer.about")}</a>
        <a href="/services" className="hover:underline">{t("footer.services")}</a>
        <a href="/contact" className="hover:underline">{t("footer.contact")}</a>
      </div>
      <p className="text-sm">{t("footer.rights")}</p>
    </footer>
  );
}
