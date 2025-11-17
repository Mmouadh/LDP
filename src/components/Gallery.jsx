// src/components/Gallery.jsx
import { motion } from "framer-motion";
import { PhotoProvider, PhotoView } from "react-photo-view";
import Capture1 from "../assets/Pics/Capture.PNG";
import Capture2 from "../assets/Pics/Capture2.PNG";
import Capture3 from "../assets/Pics/Capture3.PNG";
import Capture4 from "../assets/Pics/Capture4.PNG";
import Capture5 from "../assets/Pics/Capture5.PNG";
import Capture6 from "../assets/Pics/Capture6.PNG";
import Capture7 from "../assets/Pics/Capture7.PNG";
import Capture8 from "../assets/Pics/Capture8.PNG";
import Capture9 from "../assets/Pics/Capture9.png";
import videoEcom from "../assets/Pics/videoEcom.mp4";
import { useTranslation } from "react-i18next";

const media = [
  { src: Capture1, type: "image" },
  { src: Capture2, type: "image" },
  { src: Capture3, type: "image" },
  { src: Capture4, type: "image" },
  { src: Capture5, type: "image" },
  { src: Capture6, type: "image" },
  { src: Capture7, type: "image" },
  { src: Capture8, type: "image" },
  { src: Capture9, type: "image" },
  { src: videoEcom, type: "video" },
];

export default function Gallery() {
  const { t } = useTranslation();

  return (
    <section id="gallery" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold text-center mb-10 text-gray-900 dark:text-white"
        >
          {t("gallery.text1")}{" "}
          <span className="text-blue-600">{t("gallery.text2")}</span>
        </motion.h2>

        <PhotoProvider>
          <motion.div
            className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4"
            initial="hidden"
            whileInView="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.12 },
              },
            }}
          >
            {media.map((item, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, scale: 0.95, y: 20 },
                  visible: { opacity: 1, scale: 1, y: 0 },
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                {item.type === "image" ? (
                  <PhotoView src={item.src}>
                    <motion.img
                      src={item.src}
                      alt="Gallery Image"
                      className="w-full rounded-2xl hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </PhotoView>
                ) : (
                  <div className="w-full rounded-2xl overflow-hidden">
                    <video
                      controls
                      muted
                      loop
                      preload="metadata"
                      className="w-full rounded-2xl hover:scale-105 transition-transform duration-500"
                    >
                      <source src={item.src} type="video/mp4" />
                      {t("gallery.video_not_supported")}
                    </video>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </PhotoProvider>
      </div>
    </section>
  );
}
