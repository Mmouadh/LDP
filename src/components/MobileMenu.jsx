import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function MobileMenu({ menuOpen, setMenuOpen }) {
  const { t } = useTranslation();

  const navItems = [
    { key: "Home", href: "#home" },
    { key: "Solutions", href: "#services" },
    { key: "Showcase", href: "https://mmouadh.github.io/Portfolio", external: true },
    { key: "Team", href: "#about" },
    { key: "Connect", href: "#contact" },
  ];

  const handleNavClick = (e, href, external) => {
    e.preventDefault();
    setMenuOpen(false);
    if (external) {
      window.open(href, "_blank");
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          key="mobileMenu"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="fixed inset-0 top-10 bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white flex flex-col items-center justify-center z-40 backdrop-blur-md"
        >
          <motion.ul
            className="flex flex-col gap-8 text-2xl font-semibold tracking-wide text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            {navItems.map(({ key, href, external }) => (
              <motion.li
                key={key}
                whileHover={{ scale: 1.08, color: "#22d3ee", textShadow: "0 0 8px #22d3ee" }}
                whileTap={{ scale: 0.95 }}
              >
                <a
                  href={href}
                  onClick={(e) => handleNavClick(e, href, external)}
                  className="transition-all duration-300 relative"
                >
                  {t(`nav.${key}`)} {/* ✅ translated nav item */}
                  <motion.span
                    className="absolute left-0 -bottom-1 w-full h-0.5 bg-cyan-400 origin-left scale-x-0"
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </a>
              </motion.li>
            ))}
          </motion.ul>

          {/* Close button (optional, UX clarity) */}
          <motion.button
            onClick={() => setMenuOpen(false)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            className="absolute bottom-8 px-6 py-2 border border-cyan-500 rounded-xl text-cyan-400 hover:bg-cyan-500/10 transition-colors duration-300"
          >
            {t("Close")} {/* optional: you can also translate the "Close" button */}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
