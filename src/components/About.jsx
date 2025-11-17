import React from "react";
import { useTranslation, Trans } from "react-i18next";

export default function About() {
  const { t } = useTranslation();

  return (
    <section
      id="about"
      className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-gray-100 py-20 px-6 md:px-12 shadow-2xl w-[100%] max-w-5xl mx-auto my-16 overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,rgba(0,229,255,0.12),transparent_60%)] pointer-events-none"></div>

      <div className="relative z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-8 text-blue-400 text-center">
          <Trans i18nKey="about.title">
            About <span className="text-blue-200">LinkDev</span>Portal
          </Trans>
        </h2>

        <p className="text-lg mb-4 text-gray-300 text-center">
          <strong>{t("about.founded")}</strong> {t("about.foundedValue")} &nbsp;|&nbsp;
          <strong>{t("about.location")}</strong> {t("about.locationValue")}
        </p>

        <p className="text-lg mb-4 leading-relaxed text-gray-300">
          <strong>{t("about.mission.title")}</strong> {t("about.mission.text")}
        </p>

        <p className="text-lg mb-4 leading-relaxed text-gray-300">
          {t("about.solo")}
        </p>

        <p className="text-lg leading-relaxed text-gray-300">
          <Trans i18nKey="about.contact">
            <strong>Contact me</strong> today or check out my work to see how
            <span className="text-blue-400"> LinkDevPortal </span>can elevate your online presence!
          </Trans>
        </p>
      </div>
    </section>
  );
}
