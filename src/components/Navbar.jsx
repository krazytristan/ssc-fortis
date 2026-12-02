import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaEnvelope, FaPrint, FaBars, FaBook } from "react-icons/fa";
import ByLaws from "./ByLaws";

/* ================= CONFIG ================= */

const PRINTING_FORM_URL =
  "https://forms.gle/bN2V1zq2mmv7SzRW9";

const PROJECT_ACE_EMAIL =
  "sscfortis@gmail.com";

const links = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "News", id: "news" },
  { label: "Events", id: "events" },
  { label: "Officers", id: "officers" },
];

/* ================= STUDENT SERVICES MODAL ================= */

function StudentServices({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-navy/75 backdrop-blur-sm z-50"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            className="
              fixed z-50 top-1/2 left-1/2
              w-[92%] max-w-lg
              bg-ivory rounded-3xl shadow-editorial border border-gold/30
              overflow-hidden
            "
            initial={{ scale: 0.94, opacity: 0, x: "-50%", y: "-50%" }}
            animate={{ scale: 1, opacity: 1, x: "-50%", y: "-50%" }}
            exit={{ scale: 0.94, opacity: 0, x: "-50%", y: "-50%" }}
            transition={{ duration: 0.2 }}
          >
            <div className="bg-gradient-to-r from-crimson to-navy text-ivory px-6 py-5 flex justify-between items-center border-b border-gold/25">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-yellow/80 font-semibold">
                  SSC–FORTIS
                </p>
                <h3 className="font-display text-xl font-bold tracking-wide text-yellow">
                  Student Services
                </h3>
              </div>
              <button
                onClick={onClose}
                aria-label="Close Student Services"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-ivory flex items-center justify-center transition"
              >
                <FaTimes />
              </button>
            </div>

            <div className="p-6 space-y-5 text-navy">
              <div className="bg-white rounded-2xl p-5 border border-navy/10 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-9 h-9 rounded-xl bg-crimson/10 text-crimson flex items-center justify-center">
                    <FaEnvelope />
                  </span>
                  <h4 className="font-bold text-lg text-crimson">
                    Project ACE
                  </h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Assistant Care with Excellence (ACE) is an SSC-led
                  initiative that provides academic assistance,
                  peer mentoring, and student welfare support.
                </p>

                <a
                  href={`mailto:${PROJECT_ACE_EMAIL}?subject=Project ACE Concern`}
                  className="
                    inline-flex items-center gap-2
                    bg-crimson text-yellow
                    px-5 py-2.5 rounded-full
                    font-semibold text-sm
                    hover:bg-navy transition shadow-sm
                  "
                >
                  <FaEnvelope className="text-xs" /> Email SSC Officers
                </a>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-navy/10 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-9 h-9 rounded-xl bg-navy/10 text-navy flex items-center justify-center">
                    <FaPrint />
                  </span>
                  <h4 className="font-bold text-lg text-crimson">
                    SSC Printing Services
                  </h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Affordable and student-friendly printing services
                  offered by the SSC to support academic needs.
                </p>

                <a
                  href={PRINTING_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex items-center gap-2
                    bg-navy text-yellow
                    px-5 py-2.5 rounded-full
                    font-semibold text-sm
                    hover:bg-crimson transition shadow-sm
                  "
                >
                  <FaPrint className="text-xs" /> Upload Documents for Printing
                </a>
              </div>
            </div>

            <div className="px-6 py-4 bg-white/70 border-t border-navy/10 flex justify-end">
              <button
                onClick={onClose}
                className="
                  bg-navy/10 hover:bg-navy/20 text-navy
                  px-5 py-2 rounded-full
                  font-semibold text-sm transition
                "
              >
                Close
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ================= NAVBAR ================= */

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [pdfOpen, setPdfOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;

      if (window.scrollY < 100) {
        setActive("home");
        return;
      }

      for (const link of links) {
        if (link.id === "home") continue;
        const section = document.getElementById(link.id);
        if (!section) continue;

        if (
          scrollPos >= section.offsetTop &&
          scrollPos < section.offsetTop + section.offsetHeight
        ) {
          setActive(link.id);
          break;
        }
      }

      if (open) setOpen(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [open]);

  const goHome = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActive("home");
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-40 bg-navy/90 backdrop-blur-xl border-b border-gold/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center h-20">
          <button onClick={goHome} className="flex items-center gap-3.5 group text-left">
            <div className="w-11 h-11 rounded-full bg-white/10 border border-gold/40 p-1.5 flex items-center justify-center group-hover:scale-105 transition">
              <img
                src={`${process.env.PUBLIC_URL}/assets/ssc-logo.png`}
                alt="SSC Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <div className="text-xs sm:text-sm md:text-base font-extrabold tracking-[0.16em] text-yellow">
                SUPREME STUDENT COUNCIL
              </div>
              <div className="text-[10px] sm:text-[11px] text-ivory/75 leading-snug">
                Federation of Organized Representative
                <span className="hidden sm:inline"> • </span>
                <br className="sm:hidden" />
                Transformative Institutional Service
              </div>
            </div>
          </button>

          {/* DESKTOP LINKS */}
          <div className="hidden lg:flex items-center gap-7 font-semibold text-sm">
            {links.map((link) =>
              link.id === "home" ? (
                <button
                  key={link.id}
                  onClick={goHome}
                  className={`relative py-1.5 transition ${
                    active === "home"
                      ? "text-yellow after:absolute after:w-full after:h-0.5 after:bg-yellow after:-bottom-0.5 after:left-0 after:rounded-full"
                      : "text-ivory/80 hover:text-yellow"
                  }`}
                >
                  {link.label}
                </button>
              ) : (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative py-1.5 transition ${
                    active === link.id
                      ? "text-yellow after:absolute after:w-full after:h-0.5 after:bg-yellow after:-bottom-0.5 after:left-0 after:rounded-full"
                      : "text-ivory/80 hover:text-yellow"
                  }`}
                >
                  {link.label}
                </a>
              )
            )}

            <button
              onClick={() => setServicesOpen(true)}
              className="text-ivory/80 hover:text-yellow transition"
            >
              Student Services
            </button>

            <button
              onClick={() => setPdfOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow text-crimson font-bold text-xs uppercase tracking-wider hover:bg-ivory transition shadow-sm"
            >
              <FaBook className="text-[11px]" /> By-Laws
            </button>
          </div>

          {/* MOBILE + TABLET */}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
            className="lg:hidden w-10 h-10 rounded-xl bg-white/10 text-yellow flex items-center justify-center text-lg hover:bg-white/15 transition"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-navy/95 backdrop-blur-xl border-t border-gold/15 overflow-hidden"
            >
              <div className="flex flex-col px-6 py-4 space-y-2">
                {links.map((link) => (
                  <a
                    key={link.id}
                    href={link.id === "home" ? "#" : `#${link.id}`}
                    onClick={() => {
                      setOpen(false);
                      if (link.id === "home") goHome();
                    }}
                    className={`px-4 py-2.5 rounded-xl font-medium transition ${
                      active === link.id
                        ? "bg-crimson/80 text-yellow"
                        : "text-ivory/85 hover:bg-white/10"
                    }`}
                  >
                    {link.label}
                  </a>
                ))}

                <button
                  onClick={() => {
                    setServicesOpen(true);
                    setOpen(false);
                  }}
                  className="px-4 py-2.5 rounded-xl text-ivory/85 hover:bg-white/10 text-left font-medium transition"
                >
                  Student Services
                </button>

                <button
                  onClick={() => {
                    setPdfOpen(true);
                    setOpen(false);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-yellow text-crimson font-bold text-left transition"
                >
                  By-Laws
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <ByLaws isOpen={pdfOpen} onClose={() => setPdfOpen(false)} />
      <StudentServices
        isOpen={servicesOpen}
        onClose={() => setServicesOpen(false)}
      />
    </>
  );
}
