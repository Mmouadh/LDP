import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react"; // optional icon

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  // Show button after scrolling 300px
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) setVisible(true);
      else setVisible(false);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {visible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-4 left-4 bg-blue-400 text-gray-900 p-3 rounded-full shadow-lg hover:bg-blue-300 transition-all"
          title="Back to top"
        >
          <ArrowUp size={25} /> {/* optional arrow icon */}
        </button>
      )}
    </>
  );
}
