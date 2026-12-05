import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import jsPDF from "jspdf";
import emailjs from "@emailjs/browser";
import {
  FaCoins,
  FaUsers,
  FaMobileAlt,
  FaMoneyBillWave,
  FaPrint,
  FaCheckCircle,
  FaIdBadge,
  FaUpload,
  FaArrowLeft,
  FaArrowRight,
  FaTimes,
  FaDownload,
  FaEnvelope,
  FaAward,
  FaCalendarCheck,
  FaHandsHelping,
} from "react-icons/fa";

import gcashQR from "../assets/qrcode.jpg";
import { addMembershipSubmission } from "../utils/adminStore";

/* ===============================
   DATA
================================ */
const stepsMeta = [
  { label: "Fee Overview", icon: <FaCoins /> },
  { label: "Privileges", icon: <FaUsers /> },
  { label: "Payment & Proof", icon: <FaMobileAlt /> },
];

const privileges = [
  {
    icon: <FaCalendarCheck />,
    title: "Campus Events & Sportfest",
    desc: "Priority access to flagship SSC events, summits, and competitions.",
  },
  {
    icon: <FaAward />,
    title: "Leadership Programs",
    desc: "Participate in student leadership workshops and institutional assemblies.",
  },
  {
    icon: <FaHandsHelping />,
    title: "Project ACE & Services",
    desc: "Access peer mentoring, student welfare support, and SSC printing services.",
  },
  {
    icon: <FaUsers />,
    title: "Student Representation",
    desc: "Official membership in AMA Lipa's Supreme Student Council community.",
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

export default function MembershipFee() {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [emailStatus, setEmailStatus] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Form state
  const [fullName, setFullName] = useState("");
  const [usn, setUsn] = useState("");
  const [program, setProgram] = useState("BSIT");
  const [yearLevel, setYearLevel] = useState("1st Year");
  const [email, setEmail] = useState("");
  const [paymentMode, setPaymentMode] = useState("GCash");
  const [gcashName, setGcashName] = useState("");
  const [gcashNumber, setGcashNumber] = useState("");
  const [paymentDateTime, setPaymentDateTime] = useState("");
  const [referenceNumber, setReferenceNumber] = useState("");
  const [proofFile, setProofFile] = useState(null);
  const [proofPreview, setProofPreview] = useState("");

  const nextPage = () => {
    setDirection(1);
    setPage((p) => Math.min(p + 1, stepsMeta.length - 1));
  };
  const prevPage = () => {
    setDirection(-1);
    setPage((p) => Math.max(p - 1, 0));
  };

  useEffect(() => {
    const onOpen = () => {
      setDirection(1);
      setOpen(true);
      setPage(0);
      setErrorMsg("");
    };
    window.addEventListener("open-membership", onOpen);
    return () => window.removeEventListener("open-membership", onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setProofFile(file);
    setErrorMsg("");
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => setProofPreview(String(reader.result || ""));
      reader.readAsDataURL(file);
    } else {
      setProofPreview("");
    }
  };

  const generateReceiptPDF = (record) => {
    const doc = new jsPDF();
    doc.setFillColor(107, 15, 26);
    doc.rect(0, 0, 210, 32, "F");
    doc.setTextColor(255, 215, 0);
    doc.setFontSize(18);
    doc.text("SUPREME STUDENT COUNCIL – FORTIS", 105, 15, { align: "center" });
    doc.setFontSize(11);
    doc.text("Official Membership Payment Submission Receipt", 105, 24, {
      align: "center",
    });

    doc.setTextColor(15, 23, 42);
    doc.setFontSize(11);
    let y = 48;
    const rows = [
      ["Full Name", record.studentName],
      ["USN", record.studentId],
      ["Course / Program", record.program],
      ["Year Level", record.yearLevel],
      ["Email", record.email],
      ["Amount", "PHP 100.00 (Per Trimester)"],
      ["Mode of Payment", record.method],
      ...(record.method === "GCash"
        ? [
            ["GCash Account Name", record.gcashName],
            ["GCash Number", record.gcashNumber],
          ]
        : []),
      ["Payment Date & Time", record.paymentDateTime],
      ["Reference / OR Number", record.reference],
      ["Proof File", record.proofName],
      ["Status", "Submitted – Pending Verification"],
    ];

    rows.forEach(([k, v]) => {
      doc.setFont(undefined, "bold");
      doc.text(`${k}:`, 20, y);
      doc.setFont(undefined, "normal");
      doc.text(String(v || "—"), 75, y);
      y += 9;
    });

    doc.save(`SSC-Membership-${record.studentId || "Receipt"}.pdf`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!proofFile) {
      setErrorMsg("Please upload your proof of payment image or PDF.");
      return;
    }

    setSubmitting(true);

    const record = {
      studentName: fullName.trim(),
      studentId: usn.trim(),
      program,
      yearLevel,
      email: email.trim(),
      amount: 100,
      method: paymentMode,
      gcashName: paymentMode === "GCash" ? gcashName.trim() : "",
      gcashNumber: paymentMode === "GCash" ? gcashNumber.trim() : "",
      paymentDateTime: paymentDateTime.replace("T", " "),
      reference: referenceNumber.trim(),
      proofName: proofFile.name,
    };

    // Save to live Admin Store
    addMembershipSubmission(record);

    // Send confirmation email to student via EmailJS
    try {
      await emailjs.send(
        process.env.REACT_APP_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID",
        process.env.REACT_APP_EMAILJS_MEMBERSHIP_TEMPLATE_ID || "YOUR_TEMPLATE_ID",
        {
          to_email: record.email,
          to_name: record.studentName,
          usn: record.studentId,
          program: record.program,
          year_level: record.yearLevel,
          payment_mode: record.method,
          gcash_name: record.gcashName || "N/A",
          gcash_number: record.gcashNumber || "N/A",
          payment_datetime: record.paymentDateTime,
          reference_number: record.reference,
          amount: "₱100.00 (Per Trimester)",
        },
        process.env.REACT_APP_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY"
      );
      setEmailStatus(`Confirmation email sent to ${record.email}`);
    } catch {
      setEmailStatus(
        `Submission recorded for ${record.email}. Download your PDF receipt below.`
      );
    }

    setSubmittedRecord(record);
    setSubmitting(false);
  };

  const resetForm = () => {
    setSubmittedRecord(null);
    setFullName("");
    setUsn("");
    setEmail("");
    setGcashName("");
    setGcashNumber("");
    setPaymentDateTime("");
    setReferenceNumber("");
    setProofFile(null);
    setProofPreview("");
    setEmailStatus("");
    setErrorMsg("");
    setPage(0);
  };

  return (
    <>
      {/* PAID BADGE */}
      {submittedRecord && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-20 left-4 sm:bottom-6 sm:left-6 z-40
                     bg-emerald-600 hover:bg-emerald-700 text-white
                     px-4 py-2.5 rounded-full
                     flex items-center gap-2 shadow-editorial font-semibold text-xs sm:text-sm transition"
        >
          <FaIdBadge /> Membership Submitted
        </button>
      )}

      {/* MODAL */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-navy/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 16, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 16, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] bg-ivory text-navy rounded-3xl shadow-editorial border border-gold/35 flex flex-col overflow-hidden"
            >
              {/* HEADER */}
              <div className="bg-gradient-to-r from-crimson to-navy text-ivory px-5 sm:px-7 py-4 sm:py-5 flex justify-between items-center border-b border-gold/25 shrink-0">
                <div>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-yellow/90 font-bold">
                    AMA Computer College Lipa • SSC–FORTIS
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-ivory">
                    SSC Membership Portal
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

              {/* STEPPER BAR (hidden on receipt) */}
              {!submittedRecord && (
                <div className="bg-white border-b border-navy/10 px-4 sm:px-7 py-3 flex items-center justify-between gap-2 shrink-0">
                  {stepsMeta.map((s, idx) => {
                    const active = page === idx;
                    const done = page > idx;
                    return (
                      <button
                        key={s.label}
                        type="button"
                        onClick={() => {
                          setDirection(idx > page ? 1 : -1);
                          setPage(idx);
                        }}
                        className={`flex-1 flex items-center justify-center gap-2 py-2 px-2.5 rounded-xl text-xs font-bold transition ${
                          active
                            ? "bg-crimson text-yellow shadow-sm"
                            : done
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-ivory text-slate-500 hover:text-navy"
                        }`}
                      >
                        <span className="text-xs shrink-0">{s.icon}</span>
                        <span className="hidden sm:inline truncate">{s.label}</span>
                        <span className="sm:hidden">{idx + 1}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* CONTENT BODY */}
              <div className="flex-1 p-5 sm:p-7 overflow-y-auto overflow-x-hidden">
                {submittedRecord ? (
                  /* ================= SUBMITTED RECEIPT ================= */
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-5"
                  >
                    <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex items-start gap-4">
                      <FaCheckCircle className="text-emerald-600 text-3xl shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-display text-xl font-bold text-emerald-900">
                          Payment Proof Submitted
                        </h3>
                        <p className="text-xs sm:text-sm text-emerald-800 mt-1 flex items-center gap-1.5">
                          <FaEnvelope className="shrink-0" /> {emailStatus}
                        </p>
                      </div>
                    </div>

                    <div className="bg-white border border-navy/10 rounded-2xl p-5 shadow-sm">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-crimson mb-4">
                        Submission Summary
                      </h4>
                      <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                        <InfoRow label="Full Name" value={submittedRecord.studentName} />
                        <InfoRow label="USN" value={submittedRecord.studentId} />
                        <InfoRow label="Course / Program" value={submittedRecord.program} />
                        <InfoRow label="Year Level" value={submittedRecord.yearLevel} />
                        <InfoRow label="Email" value={submittedRecord.email} />
                        <InfoRow label="Mode of Payment" value={submittedRecord.method} />
                        {submittedRecord.method === "GCash" && (
                          <>
                            <InfoRow label="GCash Name" value={submittedRecord.gcashName} />
                            <InfoRow label="GCash Number" value={submittedRecord.gcashNumber} />
                          </>
                        )}
                        <InfoRow
                          label="Payment Date & Time"
                          value={submittedRecord.paymentDateTime}
                        />
                        <InfoRow
                          label="Reference / OR #"
                          value={submittedRecord.reference}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => generateReceiptPDF(submittedRecord)}
                        className="flex-1 bg-crimson hover:bg-navy text-yellow py-3 px-4 rounded-full font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition"
                      >
                        <FaDownload /> Download PDF Receipt
                      </button>
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="bg-navy/10 hover:bg-navy/20 text-navy py-3 px-5 rounded-full font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition"
                      >
                        <FaPrint /> Print
                      </button>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="bg-white border border-navy/15 hover:bg-ivory text-navy py-3 px-5 rounded-full font-bold text-xs sm:text-sm transition"
                      >
                        New Submission
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <AnimatePresence mode="wait" custom={direction}>
                    {/* STEP 1: FEE OVERVIEW */}
                    {page === 0 && (
                      <motion.div
                        key="step-0"
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        className="space-y-6 text-center"
                      >
                        <div className="bg-gradient-to-br from-navy to-crimson text-ivory rounded-3xl p-7 sm:p-8 shadow-card border border-gold/30">
                          <span className="inline-block px-3.5 py-1 rounded-full bg-yellow text-crimson text-[11px] font-extrabold uppercase tracking-wider mb-3">
                            Trimester Membership
                          </span>
                          <div className="font-display text-5xl font-extrabold text-yellow">
                            ₱100.00
                          </div>
                          <p className="text-sm text-ivory/85 mt-2">
                            Per Trimester • Official SSC–FORTIS Membership Fee
                          </p>
                        </div>

                        <div className="bg-white border border-navy/10 rounded-2xl p-5 text-left space-y-2 shadow-sm">
                          <h4 className="font-display font-bold text-base text-navy">
                            Why Your Membership Matters
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            Your membership fee directly funds student-led campus events, community outreach programs, Project ACE academic support, and student welfare initiatives.
                          </p>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 2: PRIVILEGES */}
                    {page === 1 && (
                      <motion.div
                        key="step-1"
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        className="space-y-4"
                      >
                        <div className="text-center mb-2">
                          <h3 className="font-display text-2xl font-bold text-navy">
                            Member Privileges
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-500">
                            Benefits included with your active SSC membership
                          </p>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          {privileges.map((item, i) => (
                            <div
                              key={i}
                              className="bg-white border border-navy/10 rounded-2xl p-5 shadow-sm"
                            >
                              <div className="w-10 h-10 rounded-xl bg-crimson/10 text-crimson flex items-center justify-center text-lg mb-3">
                                {item.icon}
                              </div>
                              <h4 className="font-display font-bold text-base text-navy mb-1">
                                {item.title}
                              </h4>
                              <p className="text-xs text-slate-600 leading-relaxed">
                                {item.desc}
                              </p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 3: PAYMENT & PROOF SUBMISSION */}
                    {page === 2 && (
                      <motion.form
                        key="step-2"
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        onSubmit={handleSubmit}
                        className="space-y-5 text-left"
                      >
                        {/* STUDENT DETAILS */}
                        <div className="bg-white border border-navy/10 rounded-2xl p-5 shadow-sm space-y-3.5">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-crimson">
                            1. Student Information
                          </h4>

                          <div className="grid sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                                Full Name *
                              </label>
                              <input
                                type="text"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                placeholder="Juan Dela Cruz"
                                required
                                className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/15 text-sm focus:outline-none focus:border-crimson"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                                USN *
                              </label>
                              <input
                                type="text"
                                value={usn}
                                onChange={(e) => setUsn(e.target.value)}
                                placeholder="e.g. 23000123400"
                                required
                                className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/15 text-sm focus:outline-none focus:border-crimson"
                              />
                            </div>
                          </div>

                          <div className="grid sm:grid-cols-3 gap-3">
                            <div>
                              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                                Course / Program *
                              </label>
                              <select
                                value={program}
                                onChange={(e) => setProgram(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/15 text-sm focus:outline-none focus:border-crimson"
                              >
                                <option value="BSIT">BSIT</option>
                                <option value="BSCS">BSCS</option>
                                <option value="BSCpE">BSCpE</option>
                                <option value="BSBA">BSBA</option>
                                <option value="BSHM">BSHM</option>
                                <option value="SHS">Senior High</option>
                              </select>
                            </div>

                            <div>
                              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                                Year Level *
                              </label>
                              <select
                                value={yearLevel}
                                onChange={(e) => setYearLevel(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/15 text-sm focus:outline-none focus:border-crimson"
                              >
                                <option value="1st Year">1st Year</option>
                                <option value="2nd Year">2nd Year</option>
                                <option value="3rd Year">3rd Year</option>
                                <option value="4th Year">4th Year</option>
                              </select>
                            </div>

                            <div>
                              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                                Email Address *
                              </label>
                              <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="student@email.com"
                                required
                                className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/15 text-sm focus:outline-none focus:border-crimson"
                              />
                            </div>
                          </div>
                        </div>

                        {/* MODE OF PAYMENT */}
                        <div className="bg-white border border-navy/10 rounded-2xl p-5 shadow-sm space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-crimson">
                              2. Mode & Details of Payment
                            </h4>
                            <div className="inline-flex bg-ivory p-1 rounded-full border border-navy/10">
                              <button
                                type="button"
                                onClick={() => setPaymentMode("GCash")}
                                className={`px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition ${
                                  paymentMode === "GCash"
                                    ? "bg-navy text-yellow shadow-sm"
                                    : "text-slate-600"
                                }`}
                              >
                                <FaMobileAlt /> GCash
                              </button>
                              <button
                                type="button"
                                onClick={() => setPaymentMode("Cash")}
                                className={`px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition ${
                                  paymentMode === "Cash"
                                    ? "bg-navy text-yellow shadow-sm"
                                    : "text-slate-600"
                                }`}
                              >
                                <FaMoneyBillWave /> Cash
                              </button>
                            </div>
                          </div>

                          {paymentMode === "GCash" ? (
                            <div className="grid sm:grid-cols-12 gap-4 items-center bg-ivory border border-navy/10 rounded-2xl p-4">
                              <div className="sm:col-span-4 text-center">
                                <img
                                  src={gcashQR}
                                  alt="GCash QR"
                                  className="w-32 mx-auto rounded-xl border border-slate-200 shadow-sm"
                                />
                              </div>
                              <div className="sm:col-span-8 text-xs sm:text-sm space-y-1">
                                <p className="font-bold text-navy">
                                  Official SSC GCash Account
                                </p>
                                <p className="text-slate-600">
                                  Account Name: <b className="text-navy">Kathryne Anne G. Sapon</b>
                                </p>
                                <p className="text-slate-600">
                                  GCash Number: <b className="text-crimson">0908-655-8661</b>
                                </p>
                                <p className="text-slate-600">
                                  Amount: <b className="text-navy">₱100.00 (Per Trimester)</b>
                                </p>
                              </div>
                            </div>
                          ) : (
                            <div className="bg-ivory border border-navy/10 rounded-2xl p-4 text-xs sm:text-sm text-slate-700">
                              <p className="font-bold text-navy mb-1">
                                Cash Payment Instructions
                              </p>
                              <p>
                                Pay <b className="text-crimson">₱100.00</b> directly to the SSC Office / Treasurer (<b>Kathryne Anne G. Sapon</b>), then enter your payment date/time and Official Receipt or Reference number below and attach a photo of your receipt.
                              </p>
                            </div>
                          )}

                          {paymentMode === "GCash" && (
                            <div className="grid sm:grid-cols-2 gap-3">
                              <div>
                                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                                  Sender GCash Name *
                                </label>
                                <input
                                  type="text"
                                  value={gcashName}
                                  onChange={(e) => setGcashName(e.target.value)}
                                  placeholder="Name on GCash account"
                                  required
                                  className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/15 text-sm focus:outline-none focus:border-crimson"
                                />
                              </div>
                              <div>
                                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                                  Sender GCash Number *
                                </label>
                                <input
                                  type="tel"
                                  value={gcashNumber}
                                  onChange={(e) => setGcashNumber(e.target.value)}
                                  placeholder="09XX-XXX-XXXX"
                                  required
                                  className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/15 text-sm focus:outline-none focus:border-crimson"
                                />
                              </div>
                            </div>
                          )}

                          <div className="grid sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                                Date & Time of Payment *
                              </label>
                              <input
                                type="datetime-local"
                                value={paymentDateTime}
                                onChange={(e) => setPaymentDateTime(e.target.value)}
                                required
                                className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/15 text-sm focus:outline-none focus:border-crimson"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                                {paymentMode === "GCash"
                                  ? "GCash Reference Number *"
                                  : "Official Receipt / Reference No. *"}
                              </label>
                              <input
                                type="text"
                                value={referenceNumber}
                                onChange={(e) => setReferenceNumber(e.target.value)}
                                placeholder="e.g. 901234567890"
                                required
                                className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/15 text-sm focus:outline-none focus:border-crimson"
                              />
                            </div>
                          </div>

                          {/* UPLOAD PROOF */}
                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1.5">
                              Upload Proof of Payment (Screenshot / Photo / PDF) *
                            </label>
                            <label className="block cursor-pointer border-2 border-dashed border-navy/20 hover:border-crimson rounded-2xl p-4 text-center bg-ivory/70 transition">
                              <input
                                type="file"
                                accept="image/*,.pdf"
                                className="hidden"
                                onChange={handleFileChange}
                              />
                              {proofPreview ? (
                                <div className="space-y-2">
                                  <img
                                    src={proofPreview}
                                    alt="Payment proof preview"
                                    className="max-h-36 mx-auto rounded-xl object-contain"
                                  />
                                  <p className="text-xs font-bold text-emerald-700">
                                    ✓ {proofFile?.name} (Click to change)
                                  </p>
                                </div>
                              ) : (
                                <div className="py-2 space-y-1 text-slate-600">
                                  <FaUpload className="mx-auto text-xl text-crimson" />
                                  <p className="text-xs font-bold text-navy">
                                    {proofFile
                                      ? `✓ ${proofFile.name}`
                                      : "Click to upload screenshot or receipt"}
                                  </p>
                                </div>
                              )}
                            </label>
                          </div>
                        </div>

                        {errorMsg && (
                          <p className="text-xs font-semibold text-crimson bg-crimson/10 px-4 py-2.5 rounded-xl">
                            {errorMsg}
                          </p>
                        )}

                        <button
                          type="submit"
                          disabled={submitting}
                          className="w-full bg-crimson hover:bg-navy text-yellow py-3.5 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition shadow-sm disabled:opacity-50"
                        >
                          <FaCheckCircle />
                          {submitting
                            ? "Submitting & Sending Confirmation..."
                            : "Submit Membership Payment"}
                        </button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                )}
              </div>

              {/* FOOTER NAV (hidden on receipt) */}
              {!submittedRecord && (
                <div className="bg-white border-t border-navy/10 px-4 sm:px-7 py-3.5 flex justify-between items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={prevPage}
                    disabled={page === 0}
                    className="inline-flex items-center gap-1.5 bg-navy/10 hover:bg-navy/20 text-navy px-4 py-2 rounded-full text-xs sm:text-sm font-semibold disabled:opacity-40 transition shrink-0"
                  >
                    <FaArrowLeft className="text-[11px]" /> Back
                  </button>

                  <span className="text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Step {page + 1} / {stepsMeta.length}
                  </span>

                  <button
                    type="button"
                    onClick={nextPage}
                    disabled={page === stepsMeta.length - 1}
                    className="inline-flex items-center gap-1.5 bg-crimson hover:bg-navy text-yellow px-4 py-2 rounded-full text-xs sm:text-sm font-semibold disabled:opacity-40 transition shrink-0"
                  >
                    Next <FaArrowRight className="text-[11px]" />
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="bg-ivory border border-navy/10 rounded-xl px-3.5 py-2">
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
        {label}
      </p>
      <p className="font-semibold text-navy truncate">{value || "—"}</p>
    </div>
  );
}
