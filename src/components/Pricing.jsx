import React from "react";
import { FaCheck } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const servicesData = [
  {
    key: "portfolio",
    oldPrice: "300 TND",
    startingPrice: "200 TND",
    features: ["Responsive Design", "SEO Optimized", "1-3 Pages", "Contact Form"]
  },
  {
    key: "landing",
    oldPrice: "500 TND",
    startingPrice: "300 TND",
    features: ["Fast Load Time", "Modern UI", "Lead Capture Form", "Responsive"]
  },
  {
    key: "pfe",
    oldPrice: "200 TND",
    startingPrice: "150 TND",
    features: ["Custom Features", "Interactive UI", "High Performance", "Responsive Design"],
    exclusive: true
  },
  {
    key: "ecommerce",
    oldPrice: "1200 TND",
    startingPrice: "999 TND",
    features: ["Product Catalog", "Shopping Cart", "Payment Integration", "Admin Dashboard"]
  }
];

export default function ServicesPricing() {
  const { t } = useTranslation();

  const scrollToContact = () => {
    const section = document.querySelector("#contact");
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-20 bg-white rounded-3xl mx-4 shadow-xl">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 bg-gradient-to-r from-cyan-400 via-blue-400 to-teal-300 bg-clip-text text-transparent">
          {t("services.title")}
        </h2>
        <p className="text-gray-600 mb-12">{t("services.description")}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service) => (
            <div
              key={service.key}
              className="relative rounded-2xl border border-gray-200 bg-white p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              {service.exclusive && (
                <div className="absolute top-0 right-0 bg-red-500 text-white font-bold px-4 py-1 rounded-bl-xl animate-bounce shadow-md">
                  {t("services.exclusive")}
                </div>
              )}

              <h3 className="text-2xl font-bold mb-3 text-gray-500">{t(`services.servicesList.${service.key}.name`)}</h3>
              <p className="text-gray-600 mb-4">{t(`services.servicesList.${service.key}.description`)}</p>

              <div className="mb-4">
                {service.oldPrice && (
                  <p className="text-gray-400 line-through text-sm">{service.oldPrice}</p>
                )}
                <p className="text-2xl font-extrabold text-green-500 animate-stop">
                  {service.startingPrice}
                </p>
              </div>

              <ul className="mb-6 space-y-2 text-gray-700">
                {service.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-2">
                    <FaCheck className="text-green-500" />
                    {t(`services.servicesList.${service.key}.features.${fIndex}`)}
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToContact}
                className="w-full py-3 px-6 rounded-full font-semibold cursor-pointer bg-blue-500 text-white hover:bg-blue-600 transition-all duration-300"
              >
                {t("services.button")}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
