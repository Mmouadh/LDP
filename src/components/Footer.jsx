import React from "react";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-gray-300 py-4 w-full">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 w-full px-6">

        {/* Brand */}
        <div className="text-center md:text-left space-y-1">
          <h1 className="text-2xl font-medium text-blue-400 tracking-wide">
            Link<span className="text-blue-600">Dev</span>Portal
          </h1>
          <p className="text-sm text-gray-400 max-w-xs">
            {t("footer.brandDescription")}
          </p>
        </div>

        {/* Socials */}
        <div className="flex gap-4 text-2xl">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition transform hover:scale-110"
            aria-label={t("footer.socials.facebook")}
          >
            <i className="fab fa-facebook"></i>
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-500 transition transform hover:scale-110"
            aria-label={t("footer.socials.instagram")}
          >
            <i className="fab fa-instagram"></i>
          </a>
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-500 transition transform hover:scale-110"
            aria-label={t("footer.socials.whatsapp")}
          >
            <i className="fab fa-whatsapp"></i>
          </a>
          <a
            href="mailto:Mail@gmail.com"
            className="hover:text-yellow-400 transition transform hover:scale-110"
            aria-label={t("footer.socials.email")}
          >
            <i className="fas fa-envelope"></i>
          </a>
        </div>
      </div>

      {/* Divider and Copyright */}
      <div className="border-t border-gray-700 mt-6 pt-2 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} LinkPortal — {t("footer.copyright")}
      </div>
    </footer>
  );
}
