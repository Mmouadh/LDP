import React, { useEffect, useState, Suspense, lazy } from "react";
import { motion } from "framer-motion";
import "./App.css";
import "react-photo-view/dist/react-photo-view.css";
import { preloadAssets } from "./utils/preloadAssets";
import Loader from "./components/Loader";
import Carousel from "./components/Carousel";
import { useTranslation } from "react-i18next";


// Lazy-load components
const Navbar = lazy(() => import("./components/Navbar"));
const Footer = lazy(() => import("./components/Footer"));
const LogoLoop = lazy(() => import("./components/LogoLoop"));
const About = lazy(() => import("./components/About"));
const Pricing = lazy(() => import("./components/Pricing"));
const ContactForm = lazy(() => import("./components/Contact"));
const Testimonials = lazy(() => import("./components/Testimonials"));
const BackToTop = lazy(() => import("./components/TopBtn"));
const HeroSection = lazy(() => import("./components/HeroSection"));
const Gallery = lazy(() => import("./components/Gallery"));
const InfoPopup = lazy(()=> import("./components/InfoPopup"))

// Assets
import img1 from "./assets/slide1.jpg";
import img2 from "./assets/slide2.png";
import img3 from "./assets/slide3.jpg";
import img4 from "./assets/slide4.jpg";
import img5 from './assets/slide5.jpg'
import img6 from './assets/slide6.jpg'


// Tech logos
import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiHtml5,
  SiCss3, SiBootstrap, SiNodedotjs, SiMongodb, SiJavascript,
  SiExpress, SiNpm, SiMysql, SiVite, SiReactrouter
} from "react-icons/si";
import { FaCode, FaDatabase } from "react-icons/fa";

const techLogos = [
  { node: <SiHtml5 />, title: "HTML5", href: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
  { node: <SiJavascript />, title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { node: <SiCss3 />, title: "CSS3", href: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
  { node: <SiBootstrap />, title: "Bootstrap", href: "https://getbootstrap.com/" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org/" },
  { node: <SiReact />, title: "React", href: "https://react.dev/" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org/" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com/" },
  { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org/" },
  { node: <SiExpress />, title: "Express", href: "https://expressjs.com/" },
  { node: <SiMongodb />, title: "MongoDB", href: "https://www.mongodb.com/" },
  { node: <SiNpm />, title: "NPM", href: "https://www.npmjs.com/" },
  { node: <SiMysql />, title: "MySQL", href: "https://www.mysql.com/" },
  { node: <SiVite />, title: "Vite", href: "https://vitejs.dev/" },
  { node: <SiReactrouter />, title: "React Router", href: "https://reactrouter.com/" },
  { node: <FaCode />, title: "Code", href: "#" },
  { node: <FaDatabase />, title: "Database", href: "#" },
];

export default function App() {
  const [isReady, setIsReady] = useState(false);
  const [showLoader, setShowLoader] = useState(true);

const { t } = useTranslation();

const SLIDES = [
  { id: 1, image: img1, title: t("carousel.slides.1") },
  { id: 2, image: img2, title: t("carousel.slides.2") },
  { id: 3, image: img3, title: t("carousel.slides.3") },
  { id: 4, image: img4, title: t("carousel.slides.4") },
  { id: 5, image: img5, title: t("carousel.slides.5") },
  { id: 6, image: img6, title: t("carousel.slides.6") },
];

  useEffect(() => {
    const criticalAssets = [img1, img2, img3];

    preloadAssets(criticalAssets).then(() => {
      setIsReady(true);

      // Keep the loader visible longer (around 4.5 seconds)
      setTimeout(() => {
        setShowLoader(false);
      }, 2000);
    });

    // Safety timeout (in case assets take too long)
    const safety = setTimeout(() => {
      setIsReady(true);
      setShowLoader(false);
    }, 8000);

    return () => clearTimeout(safety);
  }, []);

  return (
    <div
      className="app-container"
      style={{
        minHeight: "100vh",
        position: "relative",
        background: "#f5f8ff",
        overflow: "hidden",
        transition: "background 0.5s ease",
      }}
    >
      {/* Animated Loader */}
      {showLoader && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut", delay: 3.5 }} // smooth fade after 3.5s
          onAnimationComplete={() => setShowLoader(false)}
          className="fixed inset-0 z-[9999]"
        >
          <Loader />
        </motion.div>
      )}

      {/* Main Content */}
      <div
        style={{
          opacity: isReady && !showLoader ? 1 : 0,
          transition: "opacity 0.6s ease",
        }}
      >
        <Suspense fallback={<Loader />}>
          <Navbar />
          <HeroSection />

          <main style={{ padding: "1rem 0.5rem", minHeight: "85vh" }}>
            <Carousel items={SLIDES} autoplay autoplayDelay={4000} loop height="85vh" />
          </main>

          <About />
          <Pricing />
          <Gallery />
          <InfoPopup/>
          <ContactForm />
          <Testimonials />

          <div style={{ height: "100px", margin: "2rem 0 1em 0", overflow: "hidden" }}>
            <LogoLoop
              logos={techLogos}
              speed={50}
              direction="right"
              logoHeight={48}
              gap={50}
              pauseOnHover
              scaleOnHover
              fadeOut
              fadeOutColor="#000"
              ariaLabel="Technology partners"
            />
          </div>

          <Footer />
          <BackToTop />
        </Suspense>
      </div>
    </div>
  );
}
