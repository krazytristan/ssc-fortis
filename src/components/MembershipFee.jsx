import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import jsPDF from "jspdf";
import {
  FaCoins,
  FaUsers,
  FaMobileAlt,
  FaPrint,
  FaCheckCircle,
  FaIdBadge,
  FaUpload,
  FaArrowLeft,
  FaArrowRight,
  FaTimes,
} from "react-icons/fa";

import gcashQR from "../assets/qrcode.jpg";

/* ===============================
   DATA
================================ */
const pages = [
  {
    title: "Membership Fee",
    text: "₱100 – SSC Membership Fee (Per Trimester)",
    icon: <FaCoins />,
  },
  {
    title: "Member Privileges",
    text: "Join SSC events, leadership programs, community services, and exclusive activities.",
    icon: <FaUsers />,
  },
  {
    title: "How to Pay",
    text: "Login first, then pay via GCash and upload your payment proof.",
    icon: <FaMobileAlt />,
    payment: true,
  },
];

const slideVariants = {
  enter: (dir) => ({
    x: dir >= 0 ? 28 : -28,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (dir) => ({
    x: dir >= 0 ? -28 : 28,
    opacity: 0,
    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function MembershipFee({ user }) {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paid, setPaid] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);

  const nextPage = () => {
    setDirection(1);
    setPage((p) => Math.min(p + 1, pages.length - 1));
  };
  const prevPage = () => {
    setDirection(-1);
    setPage((p) => Math.max(p - 1, 0));
  };

  /* ===============================
     KEYBOARD (DESKTOP)
  ================================ */
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") nextPage();
      if (e.key === "ArrowLeft") prevPage();
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  /* ===============================
     BACKEND-READY UPLOAD
  ================================ */
  const handleUpload = async (e) => {
    if (!user) {
      window.location.href = "/login";
      return;
    }

    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);

    const formData = new FormData();
    formData.append("receipt", file);
    formData.append("amount", 100);
    formData.append("payment_method", "GCash");
    if (user?.id) formData.append("user_id", user.id);

    try {
      await fetch("/api/membership/upload", {
        method: "POST",
        body: formData,
      });

      generateReceiptPDF();
      setPaid(true);
      setShowReceipt(true);
    } catch (err) {
      console.error("Upload failed", err);
    } finally {
      setUploading(false);
    }
  };

  /* ===============================
     PDF RECEIPT
  ================================ */
  const generateReceiptPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("SSC Membership Receipt", 105, 25, { align: "center" });

    doc.setFontSize(12);
    doc.text(`Name: ${user?.name || "Student"}`, 20, 50);
    doc.text("Amount: ₱100 (Per Trimester)", 20, 60);
    doc.text("Payment Method: GCash", 20, 70);
    doc.text("Status: Confirmed", 20, 80);

    doc.save("SSC-Membership-Receipt.pdf");
  };

  return (
    <>
      {/* FLOATING DOCK BUTTON */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ x: -24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -24, opacity: 0 }}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            onClick={() => {
              setDirection(1);
              setOpen(true);
              setPage(0);
            }}
            aria-label="Open SSC Membership"
            className="fixed left-0 top-[26%] z-40
                       group flex items-center gap-3
                       bg-navy/92 backdrop-blur-xl text-ivory
                       border border-l-0 border-gold/40
                       pl-3 pr-3.5 md:pr-4 py-2.5 rounded-r-2xl shadow-editorial
                       hover:border-yellow transition-colors duration-300"
          >
            <span className="w-8 h-8 rounded-xl bg-yellow text-crimson flex items-center justify-center text-sm shadow-sm group-hover:scale-105 transition-transform duration-300">
              <FaIdBadge />
            </span>
            <div className="hidden md:flex flex-col text-left leading-tight">
              <span className="text-xs font-bold tracking-wide text-ivory">
                Membership
              </span>
              <span className="text-[10px] text-yellow/90 font-semibold">
                ₱100 / Trimester
              </span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* PAID BADGE */}
      {paid && (
        <div className="fixed bottom-6 left-6 z-40
                        bg-emerald-600 text-white
                        px-5 py-3 rounded-full
                        flex items-center gap-2 shadow-editorial font-semibold text-sm">
          <FaIdBadge /> Paid Member
        </div>
      )}

      {/* MODAL */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-navy/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 16, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 16, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg max-h-[90vh] bg-ivory text-navy rounded-3xl shadow-editorial border border-gold/30 flex flex-col overflow-hidden"
            >
              {/* HEADER */}
              <div className="bg-gradient-to-r from-crimson to-navy text-ivory px-6 py-5 flex justify-between items-center border-b border-gold/25">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-yellow/80 font-semibold">
                    Student Privileges
                  </p>
                  <h2 className="font-display text-xl font-bold text-yellow">
                    SSC Membership
                  </h2>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close Membership Modal"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-ivory flex items-center justify-center transition"
                >
                  <FaTimes />
                </button>
              </div>

              {/* STEP DOTS */}
              <div className="flex justify-center gap-2 pt-5">
                {pages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setDirection(idx > page ? 1 : -1);
                      setPage(idx);
                    }}
                    aria-label={`Step ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      page === idx ? "w-8 bg-crimson" : "w-2 bg-navy/20 hover:bg-navy/40"
                    }`}
                  />
                ))}
              </div>

              {/* CONTENT WITH SMOOTH SLIDE TRANSITION */}
              <div className="flex-1 p-6 overflow-y-auto text-center overflow-x-hidden">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={page}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                  >
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-crimson/10 text-crimson flex items-center justify-center text-3xl">
                      {pages[page].icon}
                    </div>

                    <h3 className="font-display text-2xl font-bold text-navy">
                      {pages[page].title}
                    </h3>

                    <p className="mt-2 text-slate-600 text-sm leading-relaxed max-w-sm mx-auto">
                      {pages[page].text}
                    </p>

                    {pages[page].payment && !paid && (
                      <div className="mt-6 bg-white p-5 rounded-2xl border border-navy/10 shadow-sm">
                        <img
                          src={gcashQR}
                          alt="GCash QR"
                          className="w-44 mx-auto mb-4 rounded-xl border border-slate-200"
                        />

                        <p className="text-sm text-slate-700 leading-relaxed">
                          Account Name:{" "}
                          <b className="text-navy">Kathryne Anne G. Sapon</b>
                          <br />
                          <span className="text-xs text-slate-500">(SSC Treasurer)</span>
                          <br />
                          <b className="text-crimson text-base">0908-655-8661</b>
                          <br />
                          <span className="inline-block mt-2 px-3 py-1 rounded-full bg-ivory border border-gold/40 text-xs font-semibold text-navy">
                            Amount: ₱100.00 (Per Trimester)
                          </span>
                        </p>

                        <label className="block mt-5 cursor-pointer">
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            disabled={!user}
                            onChange={handleUpload}
                          />
                          <div className="bg-crimson hover:bg-navy text-yellow py-3 px-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition shadow-sm">
                            <FaUpload />
                            {!user
                              ? "Login to Upload Payment Proof"
                              : uploading
                              ? "Uploading..."
                              : "Upload Payment Proof"}
                          </div>
                        </label>
                      </div>
                    )}

                    {paid && (
                      <div className="mt-6 text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-2xl p-5">
                        <FaCheckCircle className="text-4xl mx-auto" />
                        <p className="font-bold mt-2">
                          Membership Activated
                        </p>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* FOOTER NAV */}
              <div className="bg-white/80 border-t border-navy/10 px-6 py-4 flex justify-between items-center">
                <button
                  onClick={prevPage}
                  disabled={page === 0}
                  className="inline-flex items-center gap-2 bg-navy/10 hover:bg-navy/20 text-navy px-4 py-2 rounded-full text-sm font-semibold disabled:opacity-40 transition"
                >
                  <FaArrowLeft className="text-xs" /> Back
                </button>

                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Step {page + 1} of {pages.length}
                </span>

                <button
                  onClick={nextPage}
                  disabled={page === pages.length - 1}
                  className="inline-flex items-center gap-2 bg-crimson hover:bg-navy text-yellow px-4 py-2 rounded-full text-sm font-semibold disabled:opacity-40 transition"
                >
                  Next <FaArrowRight className="text-xs" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* RECEIPT */}
      <AnimatePresence>
        {showReceipt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-navy/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowReceipt(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-ivory border border-gold/30 rounded-3xl p-6 w-full max-w-md shadow-editorial text-navy"
            >
              <h3 className="font-display text-2xl font-bold mb-4 text-crimson">
                SSC Membership Receipt
              </h3>
              <div className="space-y-2 text-sm text-slate-700 bg-white p-4 rounded-2xl border border-navy/10">
                <p>Amount: <b className="text-navy">₱100 (Per Trimester)</b></p>
                <p>Payment: <b className="text-navy">GCash</b></p>
                <p className="text-emerald-600 font-bold">Status: Confirmed</p>
              </div>

              <button
                onClick={() => window.print()}
                className="mt-5 w-full bg-crimson hover:bg-navy text-yellow py-3 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition"
              >
                <FaPrint /> Print / Save PDF
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
