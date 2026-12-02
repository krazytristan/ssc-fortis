/* =========================================================
   ANNOUNCEMENTS.JSX
   SSC Website – AMA Computer College Lipa
========================================================= */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  FaStar,
  FaComments,
  FaCalendarAlt,
  FaBell,
  FaCamera,
  FaDownload,
  FaTimes,
  FaEnvelope,
} from "react-icons/fa";

/* =========================================================
   COUNTDOWN TIMER
========================================================= */

function Countdown({ targetDate }) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const target = new Date(targetDate);
      const diff = target - now;

      if (diff <= 0) return;

      setTime({
        d: Math.floor(diff / (1000 * 60 * 60 * 24)),
        h: Math.floor((diff / (1000 * 60 * 60)) % 24),
        m: Math.floor((diff / (1000 * 60)) % 60),
        s: Math.floor((diff / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const box =
    "flex flex-col items-center bg-navy text-yellow px-3.5 py-2.5 rounded-xl w-16 shadow-sm border border-gold/25";

  return (
    <div className="flex gap-3 mt-5 flex-wrap">
      {Object.entries(time).map(([k, v]) => (
        <div key={k} className={box}>
          <span className="text-xl font-extrabold">{v}</span>
          <span className="text-[10px] uppercase tracking-wider text-ivory/70">
            {k}
          </span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   SSC NEWS
========================================================= */

function SSCNews() {
  const news = [
    {
      title: "LinTECH na FEB-Ibig 2.0",
      date: "February 12, 2026",
      desc: "Celebrating innovation and creativity through competitions and booths.",
    },
    {
      title: "SSC Consultation",
      date: "March 20, 2026",
      desc: "Open discussion between SSC officers and students.",
    },
  ];

  return (
    <div>
      <div className="flex items-center gap-2.5 text-xl font-display font-bold text-ivory mb-4">
        <FaComments className="text-yellow" />
        SSC News
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {news.map((item, i) => (
          <div
            key={i}
            className="bg-white/5 backdrop-blur-md p-6 rounded-2xl shadow-card border border-gold/20 hover:border-gold/50 transition"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-yellow/80 mb-1">
              {item.date}
            </p>
            <h4 className="font-bold text-lg text-ivory">{item.title}</h4>
            <p className="text-sm text-ivory/80 mt-2 leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   EVENT GALLERY
========================================================= */

function EventGallery() {
  const images = [
    `${process.env.PUBLIC_URL}/gallery/1.jpg`,
    `${process.env.PUBLIC_URL}/gallery/2.jpg`,
    `${process.env.PUBLIC_URL}/gallery/3.jpg`,
    `${process.env.PUBLIC_URL}/gallery/4.jpg`,
  ];

  return (
    <div>
      <div className="flex items-center gap-2.5 text-xl font-display font-bold text-ivory mb-4">
        <FaCamera className="text-yellow" />
        Event Gallery
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((img, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-2xl border border-gold/25 shadow-card group"
          >
            <img
              src={img}
              alt="event"
              className="object-cover w-full h-40 group-hover:scale-105 transition duration-300"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   LIVE ANNOUNCEMENTS
========================================================= */

function LiveAnnouncements() {
  const items = [
    "🎓 Educational Tour 2026 – March 12, 2026",
    "❤️ LinTECH na FEB-Ibig 2.0 – February 12, 2026",
    "📅 Term 2563 Collegiate Calendar Available",
  ];

  return (
    <div className="bg-white/5 backdrop-blur-md border border-gold/25 rounded-2xl p-6 shadow-card">
      <div className="flex items-center gap-2.5 text-lg font-display font-bold text-yellow mb-3">
        <FaBell />
        Live Announcements
      </div>

      <ul className="space-y-3 text-sm text-ivory/85">
        {items.map((item, i) => (
          <li
            key={i}
            className="pb-2.5 border-b border-white/10 last:border-b-0 last:pb-0"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function Announcements() {
  const [openFeedback, setOpenFeedback] = useState(false);
  const [openCalendar, setOpenCalendar] = useState(false);

  const pdfUrl = `${process.env.PUBLIC_URL}/files/collegiate-calendar-term2563.pdf`;
  const bgImage = `${process.env.PUBLIC_URL}/assets/announcement-bg.jpg`;

  return (
    <>
      <section
        id="news"
        className="relative py-24 px-4 sm:px-6 text-ivory overflow-hidden bg-navy"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Editorial Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy/92 via-crimson/85 to-navy/95" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.24em] text-yellow/90 mb-3">
              Campus Updates
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-ivory">
              Announcements
            </h2>
            <div className="w-16 h-1 bg-yellow mx-auto rounded-full mt-4" />
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* LEFT */}
            <div className="lg:col-span-2 space-y-10">
              {/* FEATURED EVENT */}
              <motion.div
                className="bg-ivory text-navy p-7 rounded-3xl shadow-editorial border border-gold/40"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-crimson text-yellow px-3.5 py-1 rounded-full mb-3">
                  <FaStar className="text-[10px]" /> Featured Event
                </div>

                <h3 className="font-display text-2xl md:text-3xl font-extrabold text-navy">
                  Educational Tour 2026
                </h3>

                <p className="font-semibold text-crimson text-sm mt-1">
                  March 12, 2026
                </p>

                <Countdown targetDate="2026-03-12T04:30:00" />

                <p className="text-sm text-slate-600 mt-5 leading-relaxed">
                  Students will visit PAGASA, BSP Money Museum,
                  Mall of Asia and Enchanted Kingdom.
                </p>
              </motion.div>

              <SSCNews />

              <EventGallery />
            </div>

            {/* RIGHT PANEL */}
            <div className="space-y-6">
              {/* CALENDAR */}
              <div className="bg-white/5 backdrop-blur-md border border-gold/25 rounded-2xl p-6 shadow-card">
                <div className="flex items-center gap-2.5 font-display font-bold text-lg text-yellow mb-3">
                  <FaCalendarAlt />
                  Collegiate Calendar – Term 2563
                </div>
                <p className="text-xs text-ivory/75 mb-4">
                  View or download the official term academic schedule.
                </p>

                <button
                  onClick={() => setOpenCalendar(true)}
                  className="bg-yellow hover:bg-ivory text-crimson px-5 py-2.5 rounded-full font-bold text-sm transition shadow-sm"
                >
                  View Calendar
                </button>
              </div>

              <LiveAnnouncements />

              {/* FEEDBACK */}
              <div className="bg-white/5 backdrop-blur-md border border-gold/25 rounded-2xl p-6 shadow-card">
                <div className="flex items-center gap-2.5 mb-2 text-lg text-yellow">
                  <FaComments />
                  <h3 className="font-display font-bold">Website Feedback</h3>
                </div>
                <p className="text-xs text-ivory/75 mb-4">
                  Share suggestions to help us improve the SSC portal.
                </p>

                <button
                  onClick={() => setOpenFeedback(true)}
                  className="bg-yellow hover:bg-ivory text-crimson px-5 py-2.5 rounded-full font-bold text-sm transition shadow-sm"
                >
                  Give Feedback
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CALENDAR MODAL */}
      <AnimatePresence>
        {openCalendar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setOpenCalendar(false)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              className="bg-navy border border-gold/30 text-ivory w-full max-w-5xl rounded-3xl shadow-editorial p-5"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
            >
              <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
                <h3 className="font-display font-bold text-xl text-yellow">
                  Collegiate Calendar – Term 2563
                </h3>

                <div className="flex gap-3">
                  <a
                    href={pdfUrl}
                    download
                    className="bg-yellow hover:bg-ivory text-crimson px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2 transition"
                  >
                    <FaDownload /> Download
                  </a>

                  <button
                    onClick={() => setOpenCalendar(false)}
                    className="bg-white/10 hover:bg-white/20 text-ivory px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-1.5 transition"
                  >
                    <FaTimes /> Close
                  </button>
                </div>
              </div>

              <div className="w-full h-[70vh] bg-white rounded-2xl overflow-hidden">
                <iframe
                  src={pdfUrl}
                  title="calendar"
                  className="w-full h-full"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FEEDBACK MODAL */}
      <AnimatePresence>
        {openFeedback && (
          <motion.div
            className="fixed inset-0 bg-navy/75 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenFeedback(false)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              className="bg-ivory text-navy border border-gold/30 w-full max-w-md rounded-3xl shadow-editorial overflow-hidden"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
            >
              <div className="bg-gradient-to-r from-crimson to-navy text-ivory px-6 py-4 flex justify-between items-center">
                <h3 className="font-display font-bold text-lg text-yellow">
                  Website Feedback
                </h3>
                <button
                  onClick={() => setOpenFeedback(false)}
                  aria-label="Close Feedback Modal"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
                >
                  <FaTimes />
                </button>
              </div>
              <div className="p-6">
                <p className="text-sm text-slate-600 mb-5 leading-relaxed">
                  Have suggestions or concerns about the SSC Fortis website? Send us an email directly.
                </p>
                <a
                  href="mailto:sscfortis@gmail.com?subject=SSC Fortis Website Feedback"
                  className="inline-flex items-center gap-2 bg-crimson hover:bg-navy text-yellow px-5 py-2.5 rounded-full font-bold text-sm transition shadow-sm"
                >
                  <FaEnvelope className="text-xs" /> Email sscfortis@gmail.com
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
