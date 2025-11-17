import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white z-50">
      {/* Logo Animation */}
      <motion.div
        className="text-5xl font-bold tracking-widest"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }} // ⏳ slower logo appearance
      >
        <span className="text-cyan-400">L</span>
        <span className="text-white">ink</span>
        <span className="text-cyan-400">P</span>
        <span className="text-white">ortal</span>
      </motion.div>

      {/* Progress Bar Animation */}
      <motion.div
        className="mt-6 h-1 w-48 bg-cyan-500 rounded-full overflow-hidden"
        initial={{ width: 0 }}
        animate={{ width: "12rem" }}
        transition={{
          duration: 3.5, // ⏳ increased duration
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "mirror",
        }}
      />

      {/* Text Fade Animation */}
      <motion.p
        className="mt-6 text-sm text-gray-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 1.2,
          duration: 1.5,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      >
        Initializing LinkDevPortal...
      </motion.p>
    </div>
  );
}
