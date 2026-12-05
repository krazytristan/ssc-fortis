import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  FaFacebookF,
  FaInstagram,
  FaEnvelope,
  FaCommentDots,
  FaTimes,
} from "react-icons/fa";
import { addInquiry } from "../utils/adminStore";

export default function Contact() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [consent, setConsent] = useState(false);
  const [showButton, setShowButton] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  /* ================= HERO VISIBILITY ================= */
  useEffect(() => {
    const heroSection = document.getElementById("hero");
    if (!heroSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowButton(entry.isIntersecting);
      },
      { threshold: 0.4 }
    );

    observer.observe(heroSection);

    return () => observer.disconnect();
  }, []);

  /* ================= FORM HANDLERS ================= */
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!consent) return;

    setLoading(true);
    setSent(false);

    addInquiry({
      sender: formData.name,
      email: formData.email,
      subject: "Website Contact Message",
      message: formData.message,
    });

    emailjs
      .send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        "YOUR_PUBLIC_KEY"
      )
      .then(() => {
        setSent(true);
        setFormData({ name: "", email: "", message: "" });
        setConsent(false);
      })
      .catch(() => alert("Failed to send message."))
      .finally(() => setLoading(false));
  };

  return (
    <>
      {/* ================= FLOATING BUTTON ================= */}
      <AnimatePresence>
        {!open && showButton && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpen(true)}
            className="
              fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40
              bg-yellow text-crimson border border-gold/40
              p-3.5 sm:p-4 rounded-full shadow-editorial
              hover:bg-crimson hover:text-yellow
              transition transform hover:scale-110
            "
            aria-label="Contact SSC"
          >
            <FaCommentDots className="text-xl" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* ================= CONTACT MODAL ================= */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[999] bg-navy/75 backdrop-blur-sm flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="
                bg-ivory text-navy border border-gold/30
                max-w-lg w-full rounded-3xl overflow-hidden
                shadow-editorial
              "
            >
              <div className="bg-gradient-to-r from-crimson to-navy text-ivory px-6 py-5 flex justify-between items-center border-b border-gold/25">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-yellow/80 font-semibold">
                    Get In Touch
                  </p>
                  <h3 className="font-display text-xl font-bold text-yellow">
                    Contact Supreme Student Council
                  </h3>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close Contact Modal"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-ivory flex items-center justify-center transition"
                >
                  <FaTimes />
                </button>
              </div>

              <div className="p-6 sm:p-7">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white border border-navy/15 text-navy placeholder:text-slate-400 focus:outline-none focus:border-crimson transition text-sm font-medium"
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white border border-navy/15 text-navy placeholder:text-slate-400 focus:outline-none focus:border-crimson transition text-sm font-medium"
                  />

                  <textarea
                    rows="4"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your Message"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white border border-navy/15 text-navy placeholder:text-slate-400 focus:outline-none focus:border-crimson transition text-sm font-medium"
                  />

                  {/* DATA PRIVACY */}
                  <label className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 accent-crimson"
                      required
                    />
                    I consent to the collection and processing of my personal data
                    in accordance with the Data Privacy Act of 2012.
                  </label>

                  <button
                    type="submit"
                    disabled={loading || !consent}
                    className="
                      w-full bg-crimson hover:bg-navy text-yellow font-bold
                      py-3.5 rounded-full text-sm
                      transition disabled:opacity-50 shadow-sm
                    "
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </button>

                  {sent && (
                    <p className="text-emerald-600 text-sm text-center font-semibold">
                      ✔ Message sent successfully!
                    </p>
                  )}
                </form>

                {/* SOCIAL */}
                <div className="mt-6 pt-5 border-t border-navy/10 flex justify-center gap-4">
                  <a
                    href="https://web.facebook.com/profile.php?id=61580744985540"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-navy/10 text-navy hover:bg-crimson hover:text-yellow flex items-center justify-center transition"
                  >
                    <FaFacebookF />
                  </a>

                  <a
                    href="mailto:ssc.amacclipa@gmail.com"
                    className="w-10 h-10 rounded-full bg-navy/10 text-navy hover:bg-crimson hover:text-yellow flex items-center justify-center transition"
                  >
                    <FaEnvelope />
                  </a>

                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-navy/10 text-navy hover:bg-crimson hover:text-yellow flex items-center justify-center transition"
                  >
                    <FaInstagram />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
