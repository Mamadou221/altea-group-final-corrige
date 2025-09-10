"use client";

export default function Section({ title, subtitle, children }) {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        {title && (
          <h2 className="text-3xl font-bold text-center mb-4">{title}</h2>
        )}
        {subtitle && (
          <p className="text-lg text-gray-600 dark:text-gray-300 text-center mb-12">
            {subtitle}
          </p>
        )}
        <div>{children}</div>
      </div>
    </section>
  );
}
