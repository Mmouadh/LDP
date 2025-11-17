import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function InfoPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();

  const scrollToContact = () => {
    const section = document.querySelector("#contact");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <section className="flex flex-col items-center justify-center py-20 bg-white text-gray-900 text-center px-4">
      {/* Section content */}
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-600">
        {t("infoPopup.title1")}{" "}
        <span className="text-cyan-400">{t("infoPopup.title2")}</span>
      </h2>
      <p className="max-w-2xl text-gray-600 mb-6">
        {t("infoPopup.description")}
      </p>

      <button
        onClick={() => setIsOpen(true)}
        className="px-8 py-3 bg-cyan-500 hover:bg-cyan-400 text-white font-semibold rounded-3xl shadow-lg transition-all duration-300 hover:scale-105"
      >
        {t("infoPopup.learnMore")}
      </button>

      {/* Popup / Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white rounded-2xl p-8 max-w-lg w-[90%] shadow-2xl"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-3 right-3 text-gray-300 hover:text-white"
              >
                <X size={22} />
              </button>

              <h3 className="text-2xl font-bold mb-3 text-cyan-400">
                {t("infoPopup.popup.title")}
              </h3>

              <ul className="list-disc list-inside text-left space-y-2 text-gray-300 mb-6">
                <li>🚀 {t("infoPopup.popup.point1")}</li>
                <li>🎨 {t("infoPopup.popup.point2")}</li>
                <li>🤝 {t("infoPopup.popup.point3")}</li>
              </ul>

              <p className="text-gray-200 leading-relaxed text-center mt-6">
                {t("infoPopup.popup.cta")}
              </p>

              <div className="mt-6 text-center space-y-2">
                <p>
                  📍 <span className="font-medium">{t("infoPopup.location")}</span> Tunis, Tunisia
                </p>
                <p>
                  📞 <span className="font-medium">{t("infoPopup.phone")}</span>{" "}
                  <a
                    href="tel:123456789"
                    className="text-cyan-400 hover:underline"
                  >
                    123456789
                  </a>
                </p>
                <p>
                  ✉️ <span className="font-medium">{t("infoPopup.email")}</span>{" "}
                  <a
                    href="mailto:mail@gmail.com"
                    className="text-cyan-400 hover:underline"
                  >
                    mail@gmail.com
                  </a>
                </p>
              </div>

              <button
                onClick={scrollToContact}
                className="mt-6 w-full py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-white font-semibold transition-all duration-300"
              >
                {t("infoPopup.fillForm")}
              </button>

              <button
                onClick={() => setIsOpen(false)}
                className="mt-3 w-full py-2 rounded-xl bg-gray-700 hover:bg-gray-600 text-white font-semibold transition-all duration-300"
              >
                {t("Close")}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
