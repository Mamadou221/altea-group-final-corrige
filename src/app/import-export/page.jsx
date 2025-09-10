
"use client";
import { useLanguage } from "../../context/LanguageContext";

export default function ServicePage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <section 
        className="h-72 bg-cover bg-center flex items-center justify-center text-white"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581093588401-22d856f7d75f')"}}
      >
        <h1 className="text-4xl font-bold bg-black/50 p-4 rounded-lg">
          {t("servicePages.importExport.title")}
        </h1>
      </section>

      <section className="max-w-4xl mx-auto py-12 px-6 text-center">
        <p className="text-lg mb-6">{t("servicePages.importExport.description")}</p>
        <a
          href="/contact"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
        >
          {t("servicePages.contactButton")}
        </a>
      </section>
    </main>
  );
}
