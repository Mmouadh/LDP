import React, { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

export default function Carousel({
  items,
  autoplay = false,
  autoplayDelay = 5000,
  loop = true,
  height = "80vh",
}) {
  const [currentImage, setCurrentImage] = useState(0);
  const [currentText, setCurrentText] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);
  const textRef = useRef(null);

  const { t } = useTranslation();

  // Autoplay for images
  useEffect(() => {
    if (!autoplay) return;

    const startAutoplay = () => {
      clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        setCurrentImage((prev) =>
          loop ? (prev + 1) % items.length : Math.min(prev + 1, items.length - 1)
        );
      }, autoplayDelay);
    };

    if (!isPaused) startAutoplay();
    return () => clearInterval(intervalRef.current);
  }, [autoplay, autoplayDelay, loop, isPaused, items.length]);

  // Mobile text animation
  useEffect(() => {
    if (window.innerWidth > 768) return;
    if (!items[currentText]) return;

    const span = textRef.current?.querySelector("span");
    if (!span) return;

    span.style.transform = "translateX(50%)";

    const distance = span.scrollWidth + span.parentElement.clientWidth;
    const speed = 90; // pixels per second
    const duration = (distance / speed) * 1000;

    const animation = span.animate(
      [
        { transform: "translateX(50%)" },
        { transform: `translateX(-${distance - span.parentElement.clientWidth}px)` },
      ],
      { duration, iterations: 1, easing: "linear", fill: "forwards" }
    );

    animation.onfinish = () => {
      setCurrentText((prev) => (prev + 1) % items.length);
    };

    return () => animation.cancel();
  }, [currentText, items]);

  // Carousel buttons with translations
  const carouselButtons = [
    {
      label: t("carousel.buttons.gallery"),
      onClick: (e) => {
        e.preventDefault();
        document.querySelector("#gallery")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      label: t("carousel.buttons.contact"),
      onClick: (e) => {
        e.preventDefault();
        document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
      },
    },
  ];

  return (
    <div
      id="carousel"
      style={{
        width: "100%",
        maxWidth: "1200px",
        height,
        position: "relative",
        overflow: "hidden",
        borderRadius: "20px",
        boxShadow: "0 6px 24px rgba(0,0,0,0.5)",
        backgroundColor: "#111",
        margin: "0 auto",
        zIndex: 0,
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides */}
      {items.map((slide, index) => (
        <img
          key={slide.id}
          src={slide.image}
          alt={slide.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            position: "absolute",
            top: 0,
            left: 0,
            opacity: index === currentImage ? 1 : 0,
            transition: "opacity 1s ease-in-out",
          }}
        />
      ))}

      {/* Slide title overlay */}
      <div
        ref={textRef}
        className="carousel-text-overlay"
        style={{
          position: "absolute",
          bottom: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          color: "#fff",
          textShadow: "2px 2px 8px rgba(0,0,0,0.9), 0 0 20px rgba(0,0,0,0.7)",
          fontSize: "1.3rem",
          fontWeight: "700",
          textAlign: "center",
          padding: "0.5rem 1rem",
          maxWidth: "95%",
          whiteSpace: "nowrap",
          overflow: "hidden",
          zIndex: 1,
          backgroundColor: "rgba(0,0,0,0.3)",
          borderRadius: "8px",
        }}
      >
        <span style={{ display: "inline-block", willChange: "transform", color: "inherit" }}>
          {window.innerWidth > 768
            ? t(`carousel.slides.${items[currentImage].id}`)
            : t(`carousel.slides.${items[currentText].id}`)}
        </span>
      </div>

      {/* Buttons */}
      <div
        style={{
          position: "absolute",
          right: "30px",
          top: "76%",
          transform: "translateY(-50%)",
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          zIndex: 2,
        }}
      >
        {carouselButtons.map((btn) => (
          <button
            key={btn.label}
            onClick={btn.onClick}
            className="relative overflow-hidden rounded-full px-6 py-2 font-semibold text-white cursor-pointer shadow-lg border-2 border-white backdrop-blur-md transition-all duration-300"
            style={{ background: "rgba(0,0,0,0.5)", letterSpacing: "0.5px" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(59,130,246,0.8)";
              e.currentTarget.style.borderColor = "#3b82f6";
              e.currentTarget.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(0,0,0,0.5)";
              e.currentTarget.style.borderColor = "white";
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Responsive styles */}
      <style>
        {`
          @media (max-width: 768px) {
            div[style*="position: absolute"][style*="right: 30px"] {
              top: auto !important;
              bottom: 15px !important;
              right: 50%;
              transform: translateX(50%);
              flex-direction: row;
              gap: 10px;
            }
            .carousel-text-overlay {
              font-size: 0.85rem !important;
              padding: 0.25rem 0.5rem !important;
              max-width: 110% !important;
              white-space: nowrap !important;
              overflow: hidden !important;
              text-overflow: ellipsis !important;
              bottom: 8px !important;
              background-color: rgba(0,0,0,0.3) !important;
            }
            div[style*="position: absolute"][style*="right: 30px"] button {
              padding: 6px 12px !important;
              font-size: 0.8rem !important;
            }
          }
        `}
      </style>
    </div>
  );
}
