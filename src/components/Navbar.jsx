import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import MobileMenu from "./MobileMenu";

// Your logo import:
import Logo from "../assets/rmbg.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { t, i18n } = useTranslation();

  const navItems = [
    {
      key: "Home",
      href: "#",
      onClick: (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      },
    },
    {
      key: "Solutions",
      href: "#services",
      onClick: (e) => {
        e.preventDefault();
        document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    { key: "Showcase", href: "https://mmouadh.github.io/Portfolio", external: true },
    {
      key: "Team",
      href: "#about",
      onClick: (e) => {
        e.preventDefault();
        document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      key: "Connect",
      href: "#contact",
      onClick: (e) => {
        e.preventDefault();
        document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
      },
    },
  ];

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 1000);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
          bg-white/95 backdrop-blur-sm dark:bg-gray-900/80
          ${isScrolled ? "shadow-md" : ""}`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-2 py-4">
          
          {/* LOGO + TITLE */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2 font-extrabold text-gray-900 dark:text-white overflow-hidden text-xl md:text-3xl"
            style={{ fontFamily: "'Poppins', sans-serif" }}
            aria-label="LinkDevPortal home"
          >
            {/* Logo Image */}
            <img
              src={Logo}
              alt="LDP Logo"
              className="w-15 h-12 object-contain -mr-3"
            />

            {/* Animated Title */}
            <AnimatePresence mode="wait">
              {isScrolled ? (
                <motion.div
                  key="ldp"
                  initial={{ opacity: 0, x: -20, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 20, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="flex gap-1"
                >
                  <span className="text-blue-200">L</span>
                  <span className="text-blue-400">D</span>
                  <span className="text-blue-200">P</span>
                </motion.div>
              ) : (
                <motion.div
                  key="full"
                  initial={{ opacity: 0, x: 20, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -20, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="flex gap-1 whitespace-nowrap"
                >
                  Link<span className="text-blue-400">Dev</span>Portal
                </motion.div>
              )}
            </AnimatePresence>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex flex-1 justify-center">
            <ul className="flex gap-8 items-center text-lg font-medium text-gray-700 dark:text-gray-200">
              {navItems.map((item) => (
                <li key={item.key} className="relative">
                  <a
                    href={item.href}
                    onClick={item.onClick}
                    target={item.external ? "_blank" : "_self"}
                    rel={item.external ? "noopener noreferrer" : ""}
                    className="hover:text-blue-600 transition-colors duration-200"
                  >
                    {t(`nav.${item.key}`)}
                  </a>
                  <span className="absolute left-0 -bottom-1 h-1 w-full bg-blue-600 scale-x-0 origin-left transition-transform duration-300 hover:scale-x-100" />
                </li>
              ))}
            </ul>
          </div>

          {/* Desktop flags */}
          <div className="hidden md:flex gap-2 ml-6">
            <img
              src="https://flagcdn.com/w20/gb.png"
              alt="English"
              onClick={() => i18n.changeLanguage("en")}
              className={`w-6 h-6 cursor-pointer rounded-full border transition transform ${
                i18n.language === "en" ? "border-blue-600 scale-110" : "border-transparent hover:scale-110"
              }`}
            />
            <img
              src="https://flagcdn.com/w20/fr.png"
              alt="Français"
              onClick={() => i18n.changeLanguage("fr")}
              className={`w-6 h-6 cursor-pointer rounded-full border transition transform ${
                i18n.language === "fr" ? "border-blue-600 scale-110" : "border-transparent hover:scale-110"
              }`}
            />
          </div>

          {/* Mobile flags + menu toggle */}
          <div className="md:hidden flex items-center gap-3">
            <div className="flex gap-2">
              <img
                src="https://flagcdn.com/w20/gb.png"
                alt="English"
                onClick={() => i18n.changeLanguage("en")}
                className={`w-6 h-6 cursor-pointer rounded-full border transition transform ${
                  i18n.language === "en" ? "border-blue-600 scale-110" : "border-transparent hover:scale-110"
                }`}
              />
              <img
                src="https://flagcdn.com/w20/fr.png"
                alt="Français"
                onClick={() => i18n.changeLanguage("fr")}
                className={`w-6 h-6 cursor-pointer rounded-full border transition transform ${
                  i18n.language === "fr" ? "border-blue-600 scale-110" : "border-transparent hover:scale-110"
                }`}
              />
            </div>

            <button
              onClick={() => setMenuOpen((s) => !s)}
              className="flex flex-col justify-between w-6 h-5 focus:outline-none"
              aria-expanded={menuOpen}
              aria-label="Toggle menu"
            >
              <span
                className={`block h-1 w-full rounded bg-white transform transition ${
                  menuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              ></span>
              <span
                className={`block h-1 w-full rounded bg-white transition-opacity ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
              ></span>
              <span
                className={`block h-1 w-full rounded bg-white transform transition ${
                  menuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              ></span>
            </button>
          </div>
        </div>
      </nav>

      <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
    </>
  );
}
