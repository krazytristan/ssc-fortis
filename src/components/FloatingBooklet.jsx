/* ============================================================
   FLOATING BOOKLET – SSC FORTIS
   Official Digital Accomplishment Publication
============================================================ */

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import jsPDF from "jspdf";
import {
  FaBookOpen,
  FaDownload,
  FaTimes,
  FaArrowLeft,
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
  FaListUl,
} from "react-icons/fa";

import { SSC_ACCOMPLISHMENTS } from "./sscData";

/* ============================================================
   COVER META INFORMATION
============================================================ */

const coverPage = {
  title: "SSC–FORTIS",
  subtitle: "Official Accomplishment Report",
  year: "Academic Year 2025–2026",
  coverImage:
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1600&q=80",
};

/* ============================================================
   MAIN COMPONENT
============================================================ */

export default function FloatingBooklet() {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState("cover");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("open-booklet", onOpen);
    return () => window.removeEventListener("open-booklet", onOpen);
  }, []);

  useEffect(() => {
    const setVH = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty("--vh", `${vh}px`);
    };
    setVH();
    window.addEventListener("resize", setVH);
    window.addEventListener("orientationchange", setVH);
    return () => {
      window.removeEventListener("resize", setVH);
      window.removeEventListener("orientationchange", setVH);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => document.body.classList.remove("modal-open");
  }, [open]);

  useEffect(() => {
    if (!open) {
      setStage("cover");
      setIndex(0);
    }
  }, [open]);

  const exportPDF = useCallback(() => {
    const doc = new jsPDF("p", "mm", "a4");

    doc.setFontSize(22);
    doc.text(coverPage.title, 105, 30, { align: "center" });
    doc.setFontSize(16);
    doc.text(coverPage.subtitle, 105, 44, { align: "center" });
    doc.setFontSize(12);
    doc.text(coverPage.year, 105, 54, { align: "center" });

    SSC_ACCOMPLISHMENTS.forEach((item) => {
      doc.addPage();
      doc.setFontSize(16);
      doc.text(item.title, 20, 30);
      doc.setFontSize(12);
      doc.text(item.text || "", 20, 45, { maxWidth: 170 });
    });

    doc.save("SSC-FORTIS-Accomplishment-Report.pdf");
  }, []);

  return (
    <>
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 bg-navy/80 backdrop-blur-sm z-40"
              onClick={() => setOpen(false)}
            />

            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4"
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setOpen(false)}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="
                  w-full max-w-5xl
                  h-[calc(var(--vh)*92)]
                  md:h-[calc(var(--vh)*88)]
                  bg-ivory border border-gold/35 rounded-3xl shadow-editorial
                  overflow-hidden flex flex-col
                "
              >
                {/* HEADER */}
                <div className="bg-gradient-to-r from-crimson to-navy text-ivory px-4 sm:px-6 py-3.5 sm:py-4 flex justify-between items-center gap-2 border-b border-gold/25 shrink-0">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-white/10 border border-gold/35 text-yellow flex items-center justify-center shrink-0">
                      <FaBookOpen />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[10px] sm:text-[11px] font-bold tracking-[0.15em] text-yellow truncate">
                        SSC–FORTIS ACCOMPLISHMENT REPORT
                      </span>
                      <span className="block text-[10px] text-ivory/70 tracking-wider uppercase">
                        {stage === "cover"
                          ? "Publication Cover"
                          : stage === "toc"
                          ? "Table of Contents"
                          : SSC_ACCOMPLISHMENTS[index]?.title || "Article"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {stage === "detail" && (
                      <button
                        onClick={() => setStage("toc")}
                        className="bg-white/10 hover:bg-white/20 text-ivory px-3 sm:px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition"
                      >
                        <FaListUl className="text-[10px]" />
                        <span className="hidden sm:inline">Contents</span>
                      </button>
                    )}
                    {stage === "toc" && (
                      <button
                        onClick={() => setStage("cover")}
                        className="bg-white/10 hover:bg-white/20 text-ivory px-3 sm:px-4 py-1.5 rounded-full text-xs font-semibold transition"
                      >
                        Cover
                      </button>
                    )}
                    <button
                      onClick={exportPDF}
                      className="bg-yellow hover:bg-ivory text-crimson px-3 sm:px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition"
                    >
                      <FaDownload className="text-[10px]" />
                      <span className="hidden sm:inline">Export PDF</span>
                      <span className="sm:hidden">PDF</span>
                    </button>
                    <button
                      onClick={() => setOpen(false)}
                      aria-label="Close Booklet"
                      className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-ivory flex items-center justify-center transition text-sm"
                    >
                      <FaTimes />
                    </button>
                  </div>
                </div>

                {/* CONTENT */}
                <div className="flex-1 min-h-0 overflow-hidden">
                  <AnimatePresence mode="wait">
                    {stage === "cover" && (
                      <motion.div
                        key="cover"
                        className="h-full"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <CoverPage onClick={() => setStage("toc")} />
                      </motion.div>
                    )}

                    {stage === "toc" && (
                      <motion.div
                        key="toc"
                        className="h-full"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <TableOfContents
                          items={SSC_ACCOMPLISHMENTS}
                          onSelect={(i) => {
                            setIndex(i);
                            setStage("detail");
                          }}
                        />
                      </motion.div>
                    )}

                    {stage === "detail" && SSC_ACCOMPLISHMENTS[index] && (
                      <motion.div
                        key={`detail-${index}`}
                        className="h-full"
                        initial={{ opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -18 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <DetailMagazine
                          data={SSC_ACCOMPLISHMENTS[index]}
                          onBackToToc={() => setStage("toc")}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/* ============================================================
   COVER PAGE
============================================================ */

function CoverPage({ onClick }) {
  return (
    <div
      onClick={onClick}
      className="h-full flex items-center justify-center cursor-pointer relative p-4"
      style={{
        backgroundImage: `url(${coverPage.coverImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-navy/85 via-crimson/70 to-navy/90" />
      <div className="relative z-10 bg-navy/80 backdrop-blur-xl border border-gold/40 p-7 sm:p-12 rounded-3xl text-ivory text-center max-w-xl shadow-editorial">
        <span className="inline-block px-4 py-1 rounded-full bg-white/10 border border-gold/35 text-yellow text-[11px] font-bold uppercase tracking-[0.22em] mb-4">
          {SSC_ACCOMPLISHMENTS.length} Featured Accomplishments
        </span>
        <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-yellow">
          {coverPage.title}
        </h1>
        <p className="text-lg sm:text-2xl mt-3 text-ivory font-display italic">
          {coverPage.subtitle}
        </p>
        <p className="tracking-[0.2em] uppercase mt-4 text-xs text-ivory/75 font-semibold">
          {coverPage.year} • AMA Computer College Lipa
        </p>
        <button
          type="button"
          className="inline-flex items-center gap-2 mt-7 px-6 py-3 rounded-full bg-yellow hover:bg-ivory text-crimson text-xs font-extrabold uppercase tracking-wider transition shadow-sm"
        >
          Open Publication <FaArrowRight className="text-[11px]" />
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   TABLE OF CONTENTS
============================================================ */

function TableOfContents({ items, onSelect }) {
  return (
    <div className="p-5 sm:p-8 overflow-y-auto h-full bg-ivory">
      <div className="mb-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-crimson mb-1">
          {coverPage.year}
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy">
          Table of Contents
        </h2>
        <div className="w-12 h-1 bg-gold rounded-full mt-2" />
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {items.map((item, i) => {
          const num = String(i + 1).padStart(2, "0");
          return (
            <button
              key={item.id || i}
              onClick={() => onSelect(i)}
              className="
                group text-left bg-white border border-navy/10 rounded-3xl overflow-hidden
                shadow-card hover:shadow-editorial hover:border-gold/60
                hover:-translate-y-1 transition-all duration-300 flex flex-col
              "
            >
              {item.cover && (
                <div className="relative h-44 w-full overflow-hidden bg-navy/10">
                  <img
                    src={item.cover}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-navy/85 backdrop-blur-md text-yellow font-display font-bold text-xs border border-gold/30">
                    #{num}
                  </span>
                </div>
              )}

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-navy group-hover:text-crimson transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    {item.subtitle}
                  </p>
                </div>

                {Array.isArray(item.tags) && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full bg-ivory border border-navy/10 text-[10px] font-bold text-crimson uppercase tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================
   DETAIL MAGAZINE
============================================================ */

function DetailMagazine({ data, onBackToToc }) {
  const pages = ["article", "gallery", "credits"];
  const [page, setPage] = useState(0);
  const [imgIndex, setImgIndex] = useState(0);

  const images = Array.isArray(data.images) ? data.images : [];

  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const IMAGE_SWIPE = 60;

  useEffect(() => {
    setImgIndex(0);
  }, [page, data]);

  const onImageStart = (e) => setTouchStart(e.touches[0].clientX);
  const onImageMove = (e) => setTouchEnd(e.touches[0].clientX);

  const onImageEnd = () => {
    if (touchStart === null || touchEnd === null) return;
    const distance = touchStart - touchEnd;
    if (distance > IMAGE_SWIPE && imgIndex < images.length - 1) {
      setImgIndex((i) => i + 1);
    }
    if (distance < -IMAGE_SWIPE && imgIndex > 0) {
      setImgIndex((i) => i - 1);
    }
    setTouchStart(null);
    setTouchEnd(null);
  };

  return (
    <div className="h-full flex flex-col bg-ivory">
      {/* SECTION TABS + PROGRESS BAR */}
      <div className="bg-white border-b border-navy/10 px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-1.5">
          {pages.map((p, idx) => (
            <button
              key={p}
              onClick={() => setPage(idx)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold capitalize transition ${
                page === idx
                  ? "bg-crimson text-yellow"
                  : "bg-ivory text-slate-600 hover:text-navy"
              }`}
            >
              {p === "gallery" ? `Gallery (${images.length})` : p}
            </button>
          ))}
        </div>

        <button
          onClick={onBackToToc}
          className="text-xs font-bold text-navy hover:text-crimson transition hidden sm:inline"
        >
          ← All Accomplishments
        </button>
      </div>

      {/* PROGRESS BAR */}
      <div className="h-1 bg-navy/10 shrink-0">
        <div
          className="h-full bg-crimson transition-all duration-300 ease-out"
          style={{
            width: `${((page + 1) / pages.length) * 100}%`,
          }}
        />
      </div>

      {/* CONTENT */}
      <div className="flex-1 p-5 sm:p-8 overflow-y-auto overscroll-contain">
        <AnimatePresence mode="wait">
          {/* ARTICLE */}
          {pages[page] === "article" && (
            <motion.article
              key="article"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl mx-auto space-y-5 text-slate-700 leading-relaxed"
            >
              {Array.isArray(data.tags) && data.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {data.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-crimson/10 text-crimson text-[11px] font-bold uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy">
                {data.title}
              </h2>

              <p className="text-base sm:text-lg italic text-slate-500">
                {data.subtitle}
              </p>

              {images[0] && (
                <img
                  src={images[0]}
                  alt={data.title}
                  className="w-full max-h-[55vh] object-cover rounded-3xl shadow-card border border-navy/10"
                />
              )}

              <div className="bg-white border border-navy/10 rounded-3xl p-6 sm:p-7 space-y-4 shadow-sm text-sm sm:text-base">
                <p className="font-medium text-navy">{data.text}</p>
                <p>
                  This accomplishment represents a significant milestone in the
                  continuous efforts of the Supreme Student Council to foster
                  leadership, inclusivity, and active engagement among the
                  student body.
                </p>
                <p>
                  Through careful planning, consultation with advisers, and
                  coordination with various committees, the council ensured that
                  the initiative was aligned with both institutional goals and
                  student interests.
                </p>
              </div>
            </motion.article>
          )}

          {/* GALLERY */}
          {pages[page] === "gallery" && images.length > 0 && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="h-full flex flex-col items-center justify-center gap-4 select-none"
              onTouchStart={onImageStart}
              onTouchMove={onImageMove}
              onTouchEnd={onImageEnd}
            >
              <div className="relative w-full max-w-3xl flex items-center justify-center">
                <button
                  onClick={() => setImgIndex((i) => Math.max(0, i - 1))}
                  disabled={imgIndex === 0}
                  aria-label="Previous Image"
                  className="absolute left-2 z-10 w-10 h-10 rounded-full bg-navy/80 text-yellow flex items-center justify-center disabled:opacity-30 hover:bg-crimson transition"
                >
                  <FaChevronLeft />
                </button>

                <AnimatePresence mode="wait">
                  <motion.img
                    key={imgIndex}
                    src={images[imgIndex]}
                    alt={`Gallery ${imgIndex + 1}`}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.22 }}
                    className="w-full max-h-[58vh] object-contain rounded-2xl shadow-card bg-white p-2 border border-navy/10"
                  />
                </AnimatePresence>

                <button
                  onClick={() =>
                    setImgIndex((i) => Math.min(images.length - 1, i + 1))
                  }
                  disabled={imgIndex === images.length - 1}
                  aria-label="Next Image"
                  className="absolute right-2 z-10 w-10 h-10 rounded-full bg-navy/80 text-yellow flex items-center justify-center disabled:opacity-30 hover:bg-crimson transition"
                >
                  <FaChevronRight />
                </button>
              </div>

              <div className="flex gap-2.5 flex-wrap justify-center">
                {images.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setImgIndex(i)}
                    aria-label={`View image ${i + 1}`}
                    className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition ${
                      i === imgIndex
                        ? "border-crimson scale-105"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={src}
                      alt={`Thumbnail ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* CREDITS */}
          {pages[page] === "credits" && (
            <motion.div
              key="credits"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-md mx-auto mt-10 bg-white border border-navy/10 rounded-3xl p-8 text-center shadow-card space-y-3"
            >
              <img
                src={`${process.env.PUBLIC_URL}/assets/ssc-logo.png`}
                alt="SSC Logo"
                className="w-16 h-16 mx-auto object-contain mb-2"
              />
              <p className="font-display text-2xl font-extrabold text-crimson">
                Supreme Student Council – FORTIS
              </p>
              <p className="text-sm font-semibold text-navy">
                AMA Computer College Lipa Campus
              </p>
              <p className="text-xs text-slate-500">Academic Year 2025–2026</p>
              <p className="pt-2 text-xs font-bold uppercase tracking-[0.2em] text-gold">
                Leadership • Service • Excellence
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* PAGE NAV */}
      <div className="px-4 sm:px-6 py-3.5 flex justify-between items-center bg-white border-t border-navy/10 shrink-0">
        <button
          disabled={page === 0}
          onClick={() => setPage((p) => p - 1)}
          className="inline-flex items-center gap-1.5 bg-navy/10 hover:bg-navy/20 text-navy px-4 py-2 rounded-full text-xs font-bold disabled:opacity-40 transition"
        >
          <FaArrowLeft className="text-[10px]" /> Previous
        </button>

        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Page {page + 1} / {pages.length}
        </span>

        <button
          disabled={page === pages.length - 1}
          onClick={() => setPage((p) => p + 1)}
          className="inline-flex items-center gap-1.5 bg-crimson hover:bg-navy text-yellow px-4 py-2 rounded-full text-xs font-bold disabled:opacity-40 transition"
        >
          Next <FaArrowRight className="text-[10px]" />
        </button>
      </div>
    </div>
  );
}
