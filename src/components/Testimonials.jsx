import React, { useMemo } from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { LogoLoop } from "./LogoLoop"; // ✅ your existing LogoLoop component
import { useTranslation } from "react-i18next";


const testimonials = [
  {
    id: 1,
    name: "Amira B.",
    role: "Business Owner",
    image: "https://randomuser.me/api/portraits/women/18.jpg",
    review:
      "Wallah LinkPortal mchetli bchwaya ! Mon site est super moderne w facile lil clients exact kif machthit",
    rating: 4.5,
  },
 
  {
    id: 3,
    name: "Sara D.",
    role: "E-commerce Owner",
    image: "https://randomuser.me/api/portraits/women/40.jpg",
    review:
      "Hakka, très contente ! Boutique e-commerce via LinkPortal hiya moderne w facile lil clients. Bravo 👌",
    rating: 5,
  },
   {
    id: 2,
    name: "Youssef K.",
    role: "Freelancer",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
    review:
      "Site rapide w nadhif, design pro barcha ! LinkPortal 3awni barchaa fi projets mta3i",
    rating: 4,
  },
  {
    id: 4,
    name: "Omar L.",
    role: "Startup Founder",
    image: "https://randomuser.me/api/portraits/men/69.jpg",
    review:
      "LinkPortal 3mlouli site professionnel, rapide w responsive. El service top wallah 👏",
    rating: 5,
  },
];

export default function Testimonials() {
    const { t } = useTranslation();
  // Convert testimonials to "logo nodes" for LogoLoop animation
  const testimonialNodes = useMemo(
    () =>
      testimonials.map((t) => ({
        node: (
          <div
            key={t.id}
            className="bg-gray-800 text-white rounded-2xl p-4 shadow-lg w-[260px] h-[270px] flex flex-col items-center justify-start text-center"
          >
            <img
              src={t.image}
              alt={t.name}
              className="w-16 h-16 rounded-full mb-3 object-cover border-2 border-blue-400"
            />
            <h3 className="text-lg font-semibold">{t.name}</h3>
            <p className="text-sm text-gray-400 mb-1">{t.role}</p>

            {/* ⭐ Stars with half-star support */}
            <div className="flex justify-center mb-2">
              {[...Array(5)].map((_, i) => {
                const ratingDiff = t.rating - i;
                if (ratingDiff >= 1) return <FaStar key={i} className="text-yellow-400 mx-[1px]" />;
                if (ratingDiff >= 0.5) return <FaStarHalfAlt key={i} className="text-yellow-400 mx-[1px]" />;
                return <FaRegStar key={i} className="text-gray-500 mx-[1px]" />;
              })}
            </div>

            <p className="text-gray-300 text-sm leading-relaxed">
              “{t.review}”
            </p>
          </div>
        ),
      })),
    []
  );

  return (
    <section
      id="testimonials"
      className="w-[99%] mx-auto py-12 bg-gradient-to-b from-gray-800 to-gray-900 text-white rounded-3xl overflow-hidden"
    >
      <h2 className="text-3xl font-bold mb-10 text-center text-blue-400">
        {t("testimonials.text")} ✨

      </h2>

      <LogoLoop
        logos={testimonialNodes}
        speed={40}          // adjust animation speed
        direction="left"    // animation direction
        gap={40}            // space between testimonial cards
        pauseOnHover
        scaleOnHover
        fadeOut
        fadeOutColor="#111827" // fade matches background
        ariaLabel="Client testimonials"
      />
    </section>
  );
}
