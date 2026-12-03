import {
  FaFacebookF,
  FaInstagram,
  FaEnvelope,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaFileAlt,
  FaGlobe,
  FaArrowUp,
  FaTimes,
  FaUserShield,
} from "react-icons/fa";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();
  const officerTerm = `AY ${year}–${year + 1}`;

  const [showTop, setShowTop] = useState(false);
  const [showConstitution, setShowConstitution] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [lang, setLang] = useState("en");

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const TEXT = {
    en: {
      campus: "Campus Information",
      connect: "Connect With Us",
      orgs: "Student Organizations",
      legal: "Legal & Policies",
      constitution: "SSC Constitution / Charter",
      privacy: "Data Privacy Notice",
      officer: "Officer Term",
      footer: "Designed with ❤️ by the SSC Web Team",
    },
    fil: {
      campus: "Impormasyon ng Kampus",
      connect: "Makipag-ugnayan",
      orgs: "Mga Organisasyon ng Mag-aaral",
      legal: "Legal at Patakaran",
      constitution: "Saligang Batas ng SSC",
      privacy: "Abiso sa Data Privacy",
      officer: "Panunungkulan",
      footer: "Dinisenyo nang may ❤️ ng SSC Web Team",
    },
  };

  return (
    <>
      <footer className="relative bg-navy text-ivory border-t border-gold/25 pt-16 pb-28 sm:pb-24">
        <div className="max-w-7xl mx-auto px-6 grid gap-12 md:grid-cols-4">
          {/* BRAND */}
          <div className="space-y-4 text-center md:text-left">
            <div className="flex justify-center md:justify-start gap-3">
              <div className="w-11 h-11 rounded-full bg-white/10 border border-gold/30 p-1.5 flex items-center justify-center">
                <img
                  src="assets/ssc-logo.png"
                  alt="SSC Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="w-11 h-11 rounded-full bg-white/10 border border-gold/30 p-1.5 flex items-center justify-center">
                <img
                  src="assets/ssc-seal.png"
                  alt="SSC Seal"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <h3 className="font-display font-extrabold tracking-wide text-lg text-yellow">
              SUPREME STUDENT COUNCIL
            </h3>

            <p className="text-xs text-ivory/70 leading-relaxed">
              The Federation of Organized Representative <br />
              Transformative Institutional Service
            </p>

            <p className="text-xs font-semibold text-ivory/90">
              {TEXT[lang].officer}:{" "}
              <span className="text-yellow font-bold">{officerTerm}</span>
            </p>
          </div>

          {/* CAMPUS INFO */}
          <div className="space-y-3 text-center md:text-left">
            <h4 className="font-bold uppercase tracking-[0.16em] text-xs text-yellow">
              {TEXT[lang].campus}
            </h4>

            <p className="font-semibold text-sm text-ivory">
              AMA Computer College Lipa Campus
            </p>

            <p className="flex items-center justify-center md:justify-start gap-2 text-ivory/75 text-sm">
              <FaMapMarkerAlt className="text-yellow shrink-0" />
              Ayala Highway, Brgy. Balintawak
            </p>

            <p className="text-ivory/65 text-sm">
              Lipa City, Batangas
            </p>
          </div>

          {/* CONNECT */}
          <div className="space-y-4 text-center md:text-left">
            <h4 className="font-bold uppercase tracking-[0.16em] text-xs text-yellow">
              {TEXT[lang].connect}
            </h4>

            <div className="flex justify-center md:justify-start gap-3">
              <a
                href="https://web.facebook.com/profile.php?id=61580744985540"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 border border-gold/30 text-yellow hover:bg-yellow hover:text-crimson flex items-center justify-center transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 border border-gold/30 text-yellow hover:bg-yellow hover:text-crimson flex items-center justify-center transition"
              >
                <FaInstagram />
              </a>

              <a
                href="mailto:ssc.amacclipa@gmail.com"
                className="w-10 h-10 rounded-full bg-white/10 border border-gold/30 text-yellow hover:bg-yellow hover:text-crimson flex items-center justify-center transition"
              >
                <FaEnvelope />
              </a>
            </div>

            {/* STUDENT ORGS */}
            <div className="pt-3">
              <h5 className="text-[11px] font-bold uppercase tracking-wider mb-3 text-ivory/60">
                {TEXT[lang].orgs}
              </h5>

              <div className="flex justify-center md:justify-start flex-wrap gap-3">
                {[
                  { src: "assets/cba-logo.png", alt: "College of Business Administration" },
                  { src: "assets/engineering-logo.png", alt: "Engineering Students Society" },
                  { src: "assets/ccs-matrix.png", alt: "MATRIX Organization" },
                  { src: "assets/ccs-iconnect.png", alt: "iConnect Organization" },
                ].map((org, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 p-1.5 flex items-center justify-center hover:border-gold/40 transition"
                  >
                    <img
                      src={org.src}
                      alt={org.alt}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* LEGAL */}
          <div className="space-y-3 text-center md:text-left">
            <h4 className="font-bold uppercase tracking-[0.16em] text-xs text-yellow">
              {TEXT[lang].legal}
            </h4>

            <button
              onClick={() => setShowConstitution(true)}
              className="flex items-center justify-center md:justify-start gap-2 text-sm text-ivory/75 hover:text-yellow transition w-full"
            >
              <FaFileAlt className="text-yellow/80" /> {TEXT[lang].constitution}
            </button>

            <button
              onClick={() => setShowPrivacy(true)}
              className="flex items-center justify-center md:justify-start gap-2 text-sm text-ivory/75 hover:text-yellow transition w-full"
            >
              <FaShieldAlt className="text-yellow/80" /> {TEXT[lang].privacy}
            </button>

            <button
              onClick={() => setLang(lang === "en" ? "fil" : "en")}
              className="inline-flex items-center justify-center md:justify-start gap-2 text-xs font-semibold px-3.5 py-1.5 rounded-full bg-white/10 border border-gold/25 text-yellow hover:bg-white/15 transition mt-2"
            >
              <FaGlobe /> {lang === "en" ? "Filipino" : "English"}
            </button>

            <div className="pt-2">
              <Link
                to="/admin"
                className="inline-flex items-center justify-center md:justify-start gap-2 text-xs font-semibold text-ivory/65 hover:text-yellow transition"
              >
                <FaUserShield className="text-yellow/80" /> Admin Portal
              </Link>
            </div>
          </div>
        </div>

        {/* FOOTER BOTTOM */}
        <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-white/10 text-center text-xs text-ivory/60">
          © {year} Supreme Student Council – AMA Computer College Lipa Campus
          <br />
          <span className="text-ivory/50">{TEXT[lang].footer}</span>
        </div>

        {/* BACK TO TOP */}
        {showTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-yellow text-crimson border border-gold/40 hover:bg-crimson hover:text-yellow shadow-editorial flex items-center justify-center transition"
          >
            <FaArrowUp />
          </button>
        )}
      </footer>

      {/* MODALS */}
      {showConstitution && (
        <Modal title={TEXT[lang].constitution} onClose={() => setShowConstitution(false)}>
          Governing document of the Supreme Student Council. PDF version coming soon.
        </Modal>
      )}

      {showPrivacy && (
        <Modal title={TEXT[lang].privacy} onClose={() => setShowPrivacy(false)}>
          The SSC complies with the Data Privacy Act of 2012 (RA 10173).
        </Modal>
      )}
    </>
  );
}

/* ================= MODAL ================= */

function Modal({ title, children, onClose }) {
  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-navy/75 backdrop-blur-sm px-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-ivory text-navy border border-gold/30 max-w-md w-full rounded-3xl overflow-hidden shadow-editorial"
      >
        <div className="bg-gradient-to-r from-crimson to-navy text-ivory px-6 py-4 flex justify-between items-center">
          <h3 className="font-display text-lg font-bold text-yellow">{title}</h3>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
          >
            <FaTimes />
          </button>
        </div>
        <div className="p-6">
          <div className="text-sm text-slate-600 leading-relaxed">{children}</div>
          <div className="mt-6 text-right">
            <button
              onClick={onClose}
              className="bg-crimson hover:bg-navy text-yellow px-5 py-2 rounded-full text-sm font-bold transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
