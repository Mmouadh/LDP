// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import TextType from "./TextType";

const HeroSection = () => {
  const { t } = useTranslation();

  return (
    <section className="relative pt-28 md:pt-22 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      <div className="container mx-auto px-5 py-10 flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center md:text-left"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white">
            {t("hero.title1")}{" "}
            <span className="text-blue-400">
              Link<span className="text-blue-200">Dev</span>Portal
            </span>
          </h1> 

          <div className="text-5xl md:text-7xl font-poppins font-bold text-zinc-300 mb-6">
            <TextType
              text={[
                t("hero.line1"),
                t("hero.line2"),
                t("hero.line3"),
              ]}
              typingSpeed={80}
              deletingSpeed={40}
              pauseDuration={1000}
              cursorCharacter="|"
            />
          </div>

          <p className="text-gray-200 text-lg mb-8 max-w-lg mx-auto md:mx-0">
            {t("hero.description")}
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 bg-[#00E5FF] hover:bg-[#00B8D9] text-slate-900 font-semibold rounded-full shadow-xl transition-colors"
          >
            {t("hero.button")}
          </motion.button>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="flex-1 flex justify-center md:justify-end"
        >
          <img
            src="https://illustrations.popsy.co/gray/online-shopping.svg"
            alt="Hero Illustration"
            className="w-full max-w-md brightness-105 invert-[0.8] contrast-[0.8]"
          />
        </motion.div>
      </div>

      {/* Soft cyan glow for atmosphere */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,rgba(0,229,255,0.15),transparent_60%)] pointer-events-none"></div>
    </section>
  );
};

export default HeroSection;
