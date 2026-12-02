// src/components/ByLaws.jsx
import { motion, AnimatePresence } from "framer-motion";
import { FaDownload, FaTimes } from "react-icons/fa";

export default function ByLaws({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* OVERLAY */}
          <motion.div
            className="fixed inset-0 bg-navy/75 backdrop-blur-sm z-50"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* MODAL */}
          <motion.div
            className="fixed z-50 top-1/2 left-1/2 w-[95%] md:w-[82%] h-[86%] md:h-[90%]
                       bg-ivory border border-gold/30 rounded-3xl shadow-editorial flex flex-col overflow-hidden"
            initial={{ opacity: 0, scale: 0.94, x: "-50%", y: "-50%" }}
            animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
            exit={{ opacity: 0, scale: 0.94, x: "-50%", y: "-50%" }}
          >
            {/* HEADER */}
            <div className="flex justify-between items-center bg-gradient-to-r from-crimson to-navy text-ivory px-6 py-4 border-b border-gold/25">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-yellow/80 font-semibold">
                  Official Document
                </p>
                <h3 className="font-display font-bold text-lg text-yellow">
                  SSC By-Laws
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="assets/Handbook.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-yellow hover:bg-ivory text-crimson px-4 py-2 rounded-full font-bold text-xs transition shadow-sm"
                >
                  <FaDownload className="text-[11px]" /> Download PDF
                </a>

                <button
                  onClick={onClose}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-ivory flex items-center justify-center transition"
                  aria-label="Close"
                >
                  <FaTimes />
                </button>
              </div>
            </div>

            {/* PDF DISPLAY */}
            <iframe
              src="assets/Handbook.pdf"
              title="SSC By-Laws"
              className="w-full h-full bg-white"
            />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
