import { motion } from "framer-motion";
import { FaIdBadge, FaBookOpen } from "react-icons/fa";

export default function FloatingDock() {
  return (
    <motion.div
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.35, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5 bg-navy/90 backdrop-blur-2xl border border-gold/35 p-1.5 rounded-full shadow-editorial"
    >
      <button
        onClick={() => window.dispatchEvent(new CustomEvent("open-membership"))}
        className="group flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-yellow text-ivory hover:text-crimson transition-all duration-300 text-xs font-bold tracking-wide"
      >
        <FaIdBadge className="text-yellow group-hover:text-crimson text-sm transition-colors" />
        <span>Membership</span>
      </button>

      <button
        onClick={() => window.dispatchEvent(new CustomEvent("open-booklet"))}
        className="group flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-crimson hover:bg-yellow text-yellow hover:text-crimson transition-all duration-300 text-xs font-bold tracking-wide shadow-sm"
      >
        <FaBookOpen className="text-sm" />
        <span>Accomplishments</span>
      </button>
    </motion.div>
  );
}
