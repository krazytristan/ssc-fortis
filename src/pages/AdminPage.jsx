import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaChartPie,
  FaIdBadge,
  FaBullhorn,
  FaCalendarAlt,
  FaUsers,
  FaInbox,
  FaCog,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaSearch,
  FaCheck,
  FaBan,
  FaPlus,
  FaTrash,
  FaDownload,
  FaExternalLinkAlt,
  FaLock,
  FaShieldAlt,
  FaEnvelope,
  FaRedo,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import {
  loadAdminState,
  saveAdminState,
  resetAdminState,
} from "../utils/adminStore";

const ADMIN_AUTH_KEY = "ssc_admin_authenticated";

const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: <FaChartPie /> },
  { id: "memberships", label: "Memberships", icon: <FaIdBadge /> },
  { id: "announcements", label: "Announcements", icon: <FaBullhorn /> },
  { id: "events", label: "Events", icon: <FaCalendarAlt /> },
  { id: "officers", label: "Officers", icon: <FaUsers /> },
  { id: "inquiries", label: "Inquiries", icon: <FaInbox /> },
  { id: "settings", label: "Settings", icon: <FaCog /> },
];

const WEEKLY_ACTIVITY = [
  { day: "Mon", visits: 140, submissions: 4 },
  { day: "Tue", visits: 210, submissions: 7 },
  { day: "Wed", visits: 185, submissions: 5 },
  { day: "Thu", visits: 260, submissions: 9 },
  { day: "Fri", visits: 310, submissions: 12 },
  { day: "Sat", visits: 195, submissions: 6 },
  { day: "Sun", visits: 165, submissions: 3 },
];

/* ============================================================
   ADMIN LOGIN GATE
============================================================ */

const ADMIN_EMAIL =
  process.env.REACT_APP_ADMIN_EMAIL || "admin@sscfortis.edu.ph";
const ADMIN_PASSCODE =
  process.env.REACT_APP_ADMIN_PASSCODE || "fortis2026";

function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() &&
      password === ADMIN_PASSCODE
    ) {
      sessionStorage.setItem(ADMIN_AUTH_KEY, "true");
      onLogin();
    } else {
      setError("Invalid council email or passcode. Please verify your credentials.");
    }
  };

  return (
    <div className="min-h-screen bg-navy text-ivory flex items-center justify-center px-4 py-10 relative overflow-hidden">
      <div className="absolute w-96 h-96 bg-crimson/35 rounded-full -top-24 -left-24 blur-3xl pointer-events-none" />
      <div className="absolute w-96 h-96 bg-yellow/10 rounded-full -bottom-24 -right-24 blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md bg-ivory text-navy rounded-3xl shadow-editorial border border-gold/35 overflow-hidden"
      >
        <div className="bg-gradient-to-r from-crimson to-navy text-ivory px-7 py-6 border-b border-gold/25 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/10 border border-gold/40 p-2 flex items-center justify-center shrink-0">
            <img
              src={`${process.env.PUBLIC_URL}/assets/ssc-logo.png`}
              alt="SSC Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-yellow font-bold">
              SSC–FORTIS Executive Console
            </p>
            <h1 className="font-display text-2xl font-extrabold text-ivory">
              Admin Portal
            </h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-7 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Council Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="officer@sscfortis.edu.ph"
              autoComplete="username"
              required
              className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm font-medium focus:outline-none focus:border-crimson transition"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Passcode
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your passcode"
                autoComplete="current-password"
                required
                className="w-full pl-4 pr-11 py-3 rounded-xl bg-white border border-slate-200 text-sm font-medium focus:outline-none focus:border-crimson transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide passcode" : "Show passcode"}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy transition"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-xs font-semibold text-crimson bg-crimson/10 px-3.5 py-2.5 rounded-xl">
              {error}
            </p>
          )}

          <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
            <FaShieldAlt className="text-crimson shrink-0" />
            <span>Authorized Supreme Student Council officers only.</span>
          </div>

          <button
            type="submit"
            className="w-full bg-crimson hover:bg-navy text-yellow font-bold py-3.5 rounded-full text-sm flex items-center justify-center gap-2 transition shadow-sm"
          >
            <FaLock className="text-xs" /> Sign In to Dashboard
          </button>

          <div className="pt-2 text-center">
            <Link
              to="/"
              className="text-xs font-semibold text-slate-500 hover:text-crimson transition"
            >
              ← Return to Public Website
            </Link>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

/* ============================================================
   MAIN ADMIN DASHBOARD
============================================================ */

export default function AdminPage() {
  const [authed, setAuthed] = useState(
    () => sessionStorage.getItem(ADMIN_AUTH_KEY) === "true"
  );
  const [state, setState] = useState(() => loadAdminState());
  const [tab, setTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");

  // Filters & Forms
  const [memberFilter, setMemberFilter] = useState("All");
  const [inquiryFilter, setInquiryFilter] = useState("All");

  const [newAnn, setNewAnn] = useState({
    title: "",
    date: "",
    category: "SSC News",
    description: "",
  });
  const [newEvt, setNewEvt] = useState({
    title: "",
    date: "To Be Announced",
    status: "Upcoming",
    description: "",
  });
  const [newOfficer, setNewOfficer] = useState({
    name: "",
    role: "",
    type: "Officer",
  });

  useEffect(() => {
    saveAdminState(state);
  }, [state]);

  const metrics = useMemo(() => {
    const approved = state.memberships.filter((m) => m.status === "Approved");
    const pending = state.memberships.filter((m) => m.status === "Pending");
    const openInquiries = state.inquiries.filter((i) => i.status === "Open");
    const activeEvents = state.events.filter((e) => e.status !== "Completed");
    const totalRevenue = approved.reduce((sum, m) => sum + (m.amount || 0), 0);

    return {
      approvedCount: approved.length,
      pendingCount: pending.length,
      openInquiriesCount: openInquiries.length,
      activeEventsCount: activeEvents.length,
      totalRevenue,
    };
  }, [state]);

  if (!authed) {
    return <AdminLogin onLogin={() => setAuthed(true)} />;
  }

  const handleLogout = () => {
    sessionStorage.removeItem(ADMIN_AUTH_KEY);
    setAuthed(false);
  };

  /* ================= HANDLERS ================= */

  const updateMembershipStatus = (id, status) => {
    setState((prev) => ({
      ...prev,
      memberships: prev.memberships.map((m) =>
        m.id === id ? { ...m, status } : m
      ),
    }));
  };

  const exportMembersCSV = () => {
    const headers = [
      "ID",
      "Student Name",
      "Student ID",
      "Program",
      "Amount",
      "Method",
      "Reference",
      "Submitted At",
      "Status",
    ];
    const rows = state.memberships.map((m) => [
      m.id,
      m.studentName,
      m.studentId,
      m.program,
      m.amount,
      m.method,
      m.reference,
      m.submittedAt,
      m.status,
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ssc-fortis-memberships.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const addAnnouncement = (e) => {
    e.preventDefault();
    if (!newAnn.title.trim()) return;
    setState((prev) => ({
      ...prev,
      announcements: [
        {
          id: `ann-${Date.now()}`,
          ...newAnn,
          status: "Published",
        },
        ...prev.announcements,
      ],
    }));
    setNewAnn({ title: "", date: "", category: "SSC News", description: "" });
  };

  const toggleAnnouncementStatus = (id) => {
    setState((prev) => ({
      ...prev,
      announcements: prev.announcements.map((a) =>
        a.id === id
          ? { ...a, status: a.status === "Published" ? "Scheduled" : "Published" }
          : a
      ),
    }));
  };

  const deleteAnnouncement = (id) => {
    setState((prev) => ({
      ...prev,
      announcements: prev.announcements.filter((a) => a.id !== id),
    }));
  };

  const addEvent = (e) => {
    e.preventDefault();
    if (!newEvt.title.trim()) return;
    setState((prev) => ({
      ...prev,
      events: [{ id: `evt-${Date.now()}`, ...newEvt }, ...prev.events],
    }));
    setNewEvt({
      title: "",
      date: "To Be Announced",
      status: "Upcoming",
      description: "",
    });
  };

  const updateEventStatus = (id, status) => {
    setState((prev) => ({
      ...prev,
      events: prev.events.map((ev) => (ev.id === id ? { ...ev, status } : ev)),
    }));
  };

  const deleteEvent = (id) => {
    setState((prev) => ({
      ...prev,
      events: prev.events.filter((ev) => ev.id !== id),
    }));
  };

  const addOfficer = (e) => {
    e.preventDefault();
    if (!newOfficer.name.trim() || !newOfficer.role.trim()) return;
    setState((prev) => ({
      ...prev,
      officers: [
        ...prev.officers,
        { id: `off-${Date.now()}`, ...newOfficer, active: true },
      ],
    }));
    setNewOfficer({ name: "", role: "", type: "Officer" });
  };

  const toggleOfficerActive = (id) => {
    setState((prev) => ({
      ...prev,
      officers: prev.officers.map((o) =>
        o.id === id ? { ...o, active: !o.active } : o
      ),
    }));
  };

  const deleteOfficer = (id) => {
    setState((prev) => ({
      ...prev,
      officers: prev.officers.filter((o) => o.id !== id),
    }));
  };

  const toggleInquiryStatus = (id) => {
    setState((prev) => ({
      ...prev,
      inquiries: prev.inquiries.map((inq) =>
        inq.id === id
          ? { ...inq, status: inq.status === "Open" ? "Resolved" : "Open" }
          : inq
      ),
    }));
  };

  const exportJSONBackup = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ssc-fortis-admin-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setState(resetAdminState());
  };

  const q = search.trim().toLowerCase();

  const filteredMembers = state.memberships.filter((m) => {
    const matchesFilter = memberFilter === "All" || m.status === memberFilter;
    const matchesSearch =
      !q ||
      m.studentName.toLowerCase().includes(q) ||
      m.studentId.toLowerCase().includes(q) ||
      m.reference.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  const filteredInquiries = state.inquiries.filter((i) => {
    const matchesFilter = inquiryFilter === "All" || i.status === inquiryFilter;
    const matchesSearch =
      !q ||
      i.sender.toLowerCase().includes(q) ||
      i.subject.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  const filteredOfficers = state.officers.filter(
    (o) =>
      !q ||
      o.name.toLowerCase().includes(q) ||
      o.role.toLowerCase().includes(q)
  );

  const badgeFor = (id) => {
    if (id === "memberships" && metrics.pendingCount > 0)
      return metrics.pendingCount;
    if (id === "inquiries" && metrics.openInquiriesCount > 0)
      return metrics.openInquiriesCount;
    return null;
  };

  return (
    <div className="min-h-screen bg-ivory text-navy flex">
      {/* DESKTOP SIDEBAR */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col bg-navy text-ivory border-r border-gold/20 shrink-0">
        <div className="px-6 py-5 border-b border-white/10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 border border-gold/40 p-1.5 flex items-center justify-center shrink-0">
            <img
              src={`${process.env.PUBLIC_URL}/assets/ssc-logo.png`}
              alt="SSC Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-extrabold tracking-[0.16em] text-yellow truncate">
              SSC–FORTIS
            </p>
            <p className="text-[10px] text-ivory/65 truncate">
              Admin & Monitor
            </p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = tab === item.id;
            const badge = badgeFor(item.id);
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                  active
                    ? "bg-crimson text-yellow shadow-sm"
                    : "text-ivory/75 hover:bg-white/10 hover:text-ivory"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="text-base">{item.icon}</span>
                  {item.label}
                </span>
                {badge && (
                  <span className="px-2 py-0.5 rounded-full bg-yellow text-crimson text-[10px] font-extrabold">
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            to="/"
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-ivory text-xs font-semibold transition"
          >
            <FaExternalLinkAlt className="text-[10px]" /> View Live Site
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-crimson/40 hover:bg-crimson text-yellow text-xs font-bold transition"
          >
            <FaSignOutAlt /> Sign Out
          </button>
        </div>
      </aside>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-navy/70 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 w-64 bg-navy text-ivory z-50 flex flex-col lg:hidden shadow-editorial"
            >
              <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
                <span className="text-xs font-extrabold tracking-[0.16em] text-yellow">
                  SSC–FORTIS ADMIN
                </span>
                <button
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close Sidebar"
                  className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center"
                >
                  <FaTimes />
                </button>
              </div>
              <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                {NAV_ITEMS.map((item) => {
                  const active = tab === item.id;
                  const badge = badgeFor(item.id);
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setTab(item.id);
                        setSidebarOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                        active
                          ? "bg-crimson text-yellow"
                          : "text-ivory/80 hover:bg-white/10"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        {item.icon}
                        {item.label}
                      </span>
                      {badge && (
                        <span className="px-2 py-0.5 rounded-full bg-yellow text-crimson text-[10px] font-extrabold">
                          {badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
              <div className="p-4 border-t border-white/10 space-y-2">
                <Link
                  to="/"
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 text-ivory text-xs font-semibold"
                >
                  <FaExternalLinkAlt className="text-[10px]" /> View Live Site
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-crimson text-yellow text-xs font-bold"
                >
                  <FaSignOutAlt /> Sign Out
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOP HEADER */}
        <header className="bg-white border-b border-navy/10 px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="Open Menu"
              className="lg:hidden w-10 h-10 rounded-xl bg-ivory border border-navy/10 flex items-center justify-center text-navy"
            >
              <FaBars />
            </button>
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-extrabold text-navy capitalize">
                {tab}
              </h1>
              <p className="text-xs text-slate-500 hidden sm:block">
                Supreme Student Council • AMA Computer College Lipa
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search records..."
                className="w-full pl-9 pr-4 py-2 rounded-full bg-ivory border border-navy/10 text-xs font-medium focus:outline-none focus:border-crimson transition"
              />
            </div>

            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-navy text-yellow text-xs font-bold hover:bg-crimson transition shrink-0"
            >
              Live Site <FaExternalLinkAlt className="text-[10px]" />
            </Link>
          </div>
        </header>

        {/* WORKSPACE BODY */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-6">
          {/* ==================== OVERVIEW ==================== */}
          {tab === "overview" && (
            <div className="space-y-6">
              {/* KPI CARDS */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                  label="Verified Collections"
                  value={`₱${metrics.totalRevenue.toLocaleString()}`}
                  sub={`${metrics.approvedCount} approved members`}
                  accent="text-emerald-600"
                />
                <StatCard
                  label="Pending Verifications"
                  value={metrics.pendingCount}
                  sub="GCash proofs awaiting review"
                  accent="text-amber-600"
                />
                <StatCard
                  label="Active Programs"
                  value={metrics.activeEventsCount}
                  sub={`${state.announcements.length} announcements`}
                  accent="text-crimson"
                />
                <StatCard
                  label="Open Inquiries"
                  value={metrics.openInquiriesCount}
                  sub={`${state.officers.length} council members`}
                  accent="text-navy"
                />
              </div>

              {/* CHART + SYSTEM HEALTH */}
              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white border border-navy/10 rounded-3xl p-6 shadow-card">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="font-display text-lg font-bold text-navy">
                        Weekly Portal Activity
                      </h2>
                      <p className="text-xs text-slate-500">
                        Student visits & membership submissions
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                      ● Live Monitor
                    </span>
                  </div>

                  <div className="grid grid-cols-7 gap-3 items-end h-44 pt-4">
                    {WEEKLY_ACTIVITY.map((d) => {
                      const heightPct = Math.round((d.visits / 320) * 100);
                      return (
                        <div
                          key={d.day}
                          className="flex flex-col items-center gap-2 h-full justify-end"
                        >
                          <span className="text-[10px] font-bold text-slate-500">
                            {d.visits}
                          </span>
                          <div className="w-full max-w-[36px] bg-ivory rounded-xl overflow-hidden flex items-end h-28 border border-navy/10">
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: `${heightPct}%` }}
                              transition={{ duration: 0.5 }}
                              className="w-full bg-gradient-to-t from-crimson to-navy rounded-t-lg"
                            />
                          </div>
                          <span className="text-[11px] font-bold text-navy">
                            {d.day}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* SYSTEM HEALTH */}
                <div className="lg:col-span-5 bg-white border border-navy/10 rounded-3xl p-6 shadow-card flex flex-col justify-between">
                  <div>
                    <h2 className="font-display text-lg font-bold text-navy mb-1">
                      Service & Integration Monitor
                    </h2>
                    <p className="text-xs text-slate-500 mb-5">
                      Real-time status of SSC–FORTIS modules
                    </p>

                    <div className="space-y-3">
                      {[
                        { name: "Public Portal & Assets", status: "Operational" },
                        { name: "Membership GCash Upload", status: "Operational" },
                        { name: "Accomplishment Report PDF", status: "Operational" },
                        { name: "Project ACE & Printing Form", status: "Operational" },
                        { name: "EmailJS Contact Relay", status: "Configured" },
                      ].map((svc, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-xs"
                        >
                          <span className="font-semibold text-navy">
                            {svc.name}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold">
                            ● {svc.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* RECENT SUBMISSIONS */}
              <div className="bg-white border border-navy/10 rounded-3xl p-6 shadow-card">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-lg font-bold text-navy">
                    Pending Membership Reviews
                  </h2>
                  <button
                    onClick={() => setTab("memberships")}
                    className="text-xs font-bold text-crimson hover:underline"
                  >
                    Manage All →
                  </button>
                </div>

                <div className="space-y-3">
                  {state.memberships
                    .filter((m) => m.status === "Pending")
                    .slice(0, 3)
                    .map((m) => (
                      <div
                        key={m.id}
                        className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-ivory border border-navy/10"
                      >
                        <div>
                          <p className="font-bold text-sm text-navy">
                            {m.studentName}{" "}
                            <span className="text-xs font-normal text-slate-500">
                              ({m.studentId} • {m.program})
                            </span>
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            Ref: {m.reference} • ₱{m.amount} via {m.method}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateMembershipStatus(m.id, "Approved")
                            }
                            className="px-3.5 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() =>
                              updateMembershipStatus(m.id, "Rejected")
                            }
                            className="px-3.5 py-1.5 rounded-full bg-crimson/10 text-crimson text-xs font-bold hover:bg-crimson hover:text-white transition"
                          >
                            Reject
                          </button>
                        </div>
                      </div>
                    ))}
                  {metrics.pendingCount === 0 && (
                    <p className="text-sm text-slate-500 py-4 text-center">
                      All membership submissions have been reviewed.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ==================== MEMBERSHIPS ==================== */}
          {tab === "memberships" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {["All", "Pending", "Approved", "Rejected"].map((f) => (
                    <button
                      key={f}
                      onClick={() => setMemberFilter(f)}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                        memberFilter === f
                          ? "bg-crimson text-yellow"
                          : "bg-white border border-navy/10 text-navy hover:bg-navy/5"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>

                <button
                  onClick={exportMembersCSV}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy text-yellow text-xs font-bold hover:bg-crimson transition"
                >
                  <FaDownload className="text-[11px]" /> Export CSV
                </button>
              </div>

              <div className="bg-white border border-navy/10 rounded-3xl shadow-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-ivory border-b border-navy/10 text-[11px] uppercase tracking-wider text-slate-500">
                        <th className="py-3.5 px-5">Student</th>
                        <th className="py-3.5 px-4">Program</th>
                        <th className="py-3.5 px-4">Reference</th>
                        <th className="py-3.5 px-4">Submitted</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-navy/10">
                      {filteredMembers.map((m) => (
                        <tr key={m.id} className="hover:bg-ivory/60 transition">
                          <td className="py-3.5 px-5">
                            <p className="font-bold text-navy">{m.studentName}</p>
                            <p className="text-xs text-slate-500">{m.studentId}</p>
                          </td>
                          <td className="py-3.5 px-4 text-xs font-semibold">
                            {m.program}
                          </td>
                          <td className="py-3.5 px-4 text-xs font-mono text-slate-600">
                            {m.reference} (₱{m.amount})
                          </td>
                          <td className="py-3.5 px-4 text-xs text-slate-500">
                            {m.submittedAt}
                          </td>
                          <td className="py-3.5 px-4">
                            <StatusBadge status={m.status} />
                          </td>
                          <td className="py-3.5 px-5 text-right">
                            <div className="inline-flex gap-2">
                              <button
                                onClick={() =>
                                  updateMembershipStatus(m.id, "Approved")
                                }
                                title="Approve"
                                className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition"
                              >
                                <FaCheck className="text-xs" />
                              </button>
                              <button
                                onClick={() =>
                                  updateMembershipStatus(m.id, "Rejected")
                                }
                                title="Reject"
                                className="w-8 h-8 rounded-full bg-crimson/10 text-crimson hover:bg-crimson hover:text-white flex items-center justify-center transition"
                              >
                                <FaBan className="text-xs" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ==================== ANNOUNCEMENTS ==================== */}
          {tab === "announcements" && (
            <div className="grid lg:grid-cols-12 gap-6">
              <form
                onSubmit={addAnnouncement}
                className="lg:col-span-4 bg-white border border-navy/10 rounded-3xl p-6 shadow-card space-y-4 h-fit"
              >
                <h2 className="font-display text-lg font-bold text-navy">
                  Publish Announcement
                </h2>
                <input
                  type="text"
                  placeholder="Title"
                  value={newAnn.title}
                  onChange={(e) =>
                    setNewAnn({ ...newAnn, title: e.target.value })
                  }
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm focus:outline-none focus:border-crimson"
                />
                <input
                  type="text"
                  placeholder="Date (e.g. March 25, 2026)"
                  value={newAnn.date}
                  onChange={(e) =>
                    setNewAnn({ ...newAnn, date: e.target.value })
                  }
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm focus:outline-none focus:border-crimson"
                />
                <select
                  value={newAnn.category}
                  onChange={(e) =>
                    setNewAnn({ ...newAnn, category: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm focus:outline-none focus:border-crimson"
                >
                  <option>SSC News</option>
                  <option>Featured Event</option>
                  <option>Academic Advisory</option>
                </select>
                <textarea
                  rows="3"
                  placeholder="Announcement details..."
                  value={newAnn.description}
                  onChange={(e) =>
                    setNewAnn({ ...newAnn, description: e.target.value })
                  }
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm focus:outline-none focus:border-crimson"
                />
                <button
                  type="submit"
                  className="w-full bg-crimson hover:bg-navy text-yellow font-bold py-3 rounded-full text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
                >
                  <FaPlus /> Publish
                </button>
              </form>

              <div className="lg:col-span-8 space-y-4">
                {state.announcements.map((a) => (
                  <div
                    key={a.id}
                    className="bg-white border border-navy/10 rounded-3xl p-6 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="px-2.5 py-0.5 rounded-full bg-navy/10 text-navy text-[10px] font-bold uppercase">
                          {a.category}
                        </span>
                        <span className="text-xs text-slate-500">{a.date}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-navy">
                        {a.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">
                        {a.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => toggleAnnouncementStatus(a.id)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                          a.status === "Published"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {a.status}
                      </button>
                      <button
                        onClick={() => deleteAnnouncement(a.id)}
                        aria-label="Delete Announcement"
                        className="w-8 h-8 rounded-full bg-crimson/10 text-crimson hover:bg-crimson hover:text-white flex items-center justify-center transition"
                      >
                        <FaTrash className="text-xs" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== EVENTS ==================== */}
          {tab === "events" && (
            <div className="grid lg:grid-cols-12 gap-6">
              <form
                onSubmit={addEvent}
                className="lg:col-span-4 bg-white border border-navy/10 rounded-3xl p-6 shadow-card space-y-4 h-fit"
              >
                <h2 className="font-display text-lg font-bold text-navy">
                  Add SSC Event
                </h2>
                <input
                  type="text"
                  placeholder="Event Title"
                  value={newEvt.title}
                  onChange={(e) =>
                    setNewEvt({ ...newEvt, title: e.target.value })
                  }
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm focus:outline-none focus:border-crimson"
                />
                <input
                  type="text"
                  placeholder="Date"
                  value={newEvt.date}
                  onChange={(e) =>
                    setNewEvt({ ...newEvt, date: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm focus:outline-none focus:border-crimson"
                />
                <select
                  value={newEvt.status}
                  onChange={(e) =>
                    setNewEvt({ ...newEvt, status: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm focus:outline-none focus:border-crimson"
                >
                  <option>Upcoming</option>
                  <option>Ongoing</option>
                  <option>Completed</option>
                </select>
                <textarea
                  rows="3"
                  placeholder="Description..."
                  value={newEvt.description}
                  onChange={(e) =>
                    setNewEvt({ ...newEvt, description: e.target.value })
                  }
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm focus:outline-none focus:border-crimson"
                />
                <button
                  type="submit"
                  className="w-full bg-crimson hover:bg-navy text-yellow font-bold py-3 rounded-full text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
                >
                  <FaPlus /> Create Event
                </button>
              </form>

              <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
                {state.events.map((ev) => (
                  <div
                    key={ev.id}
                    className="bg-white border border-navy/10 rounded-3xl p-5 shadow-card flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-bold text-crimson">
                          {ev.date}
                        </span>
                        <select
                          value={ev.status}
                          onChange={(e) =>
                            updateEventStatus(ev.id, e.target.value)
                          }
                          className="text-xs font-bold px-2.5 py-1 rounded-full bg-ivory border border-navy/10"
                        >
                          <option>Upcoming</option>
                          <option>Ongoing</option>
                          <option>Completed</option>
                        </select>
                      </div>
                      <h3 className="font-display text-lg font-bold text-navy">
                        {ev.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                        {ev.description}
                      </p>
                    </div>
                    <div className="flex justify-end">
                      <button
                        onClick={() => deleteEvent(ev.id)}
                        className="text-xs font-semibold text-crimson hover:underline flex items-center gap-1"
                      >
                        <FaTrash className="text-[10px]" /> Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== OFFICERS ==================== */}
          {tab === "officers" && (
            <div className="grid lg:grid-cols-12 gap-6">
              <form
                onSubmit={addOfficer}
                className="lg:col-span-4 bg-white border border-navy/10 rounded-3xl p-6 shadow-card space-y-4 h-fit"
              >
                <h2 className="font-display text-lg font-bold text-navy">
                  Add Council Member
                </h2>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={newOfficer.name}
                  onChange={(e) =>
                    setNewOfficer({ ...newOfficer, name: e.target.value })
                  }
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm focus:outline-none focus:border-crimson"
                />
                <input
                  type="text"
                  placeholder="Position / Role"
                  value={newOfficer.role}
                  onChange={(e) =>
                    setNewOfficer({ ...newOfficer, role: e.target.value })
                  }
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm focus:outline-none focus:border-crimson"
                />
                <select
                  value={newOfficer.type}
                  onChange={(e) =>
                    setNewOfficer({ ...newOfficer, type: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm focus:outline-none focus:border-crimson"
                >
                  <option>Officer</option>
                  <option>Adviser</option>
                </select>
                <button
                  type="submit"
                  className="w-full bg-crimson hover:bg-navy text-yellow font-bold py-3 rounded-full text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
                >
                  <FaPlus /> Add Member
                </button>
              </form>

              <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
                {filteredOfficers.map((o) => (
                  <div
                    key={o.id}
                    className="bg-white border border-navy/10 rounded-2xl p-5 shadow-card flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-navy truncate">
                        {o.name}
                      </p>
                      <p className="text-xs text-crimson font-semibold truncate">
                        {o.role}
                      </p>
                      <span className="inline-block mt-1.5 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-ivory border border-navy/10 text-slate-600">
                        {o.type}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => toggleOfficerActive(o.id)}
                        className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                          o.active
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {o.active ? "Active" : "Inactive"}
                      </button>
                      <button
                        onClick={() => deleteOfficer(o.id)}
                        aria-label="Remove Officer"
                        className="w-8 h-8 rounded-full bg-crimson/10 text-crimson hover:bg-crimson hover:text-white flex items-center justify-center transition"
                      >
                        <FaTrash className="text-xs" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== INQUIRIES ==================== */}
          {tab === "inquiries" && (
            <div className="space-y-5">
              <div className="flex gap-2">
                {["All", "Open", "Resolved"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setInquiryFilter(f)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                      inquiryFilter === f
                        ? "bg-crimson text-yellow"
                        : "bg-white border border-navy/10 text-navy hover:bg-navy/5"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                {filteredInquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="bg-white border border-navy/10 rounded-3xl p-6 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            inq.status === "Open"
                              ? "bg-amber-50 text-amber-700"
                              : "bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {inq.status}
                        </span>
                        <span className="text-xs text-slate-500">
                          {inq.date} • {inq.sender} ({inq.email})
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-navy">
                        {inq.subject}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">
                        {inq.message}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={`mailto:${inq.email}?subject=Re: ${encodeURIComponent(
                          inq.subject
                        )}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-navy text-yellow text-xs font-bold hover:bg-crimson transition"
                      >
                        <FaEnvelope className="text-[11px]" /> Reply
                      </a>
                      <button
                        onClick={() => toggleInquiryStatus(inq.id)}
                        className="px-4 py-2 rounded-full bg-ivory border border-navy/15 text-navy text-xs font-bold hover:bg-emerald-50 hover:text-emerald-700 transition"
                      >
                        {inq.status === "Open" ? "Mark Resolved" : "Reopen"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== SETTINGS ==================== */}
          {tab === "settings" && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-navy/10 rounded-3xl p-6 shadow-card space-y-4">
                <h2 className="font-display text-xl font-bold text-navy">
                  Data Backup & Export
                </h2>
                <p className="text-sm text-slate-600">
                  Download a complete JSON snapshot of all announcements, events, membership records, officers, and inquiries.
                </p>
                <button
                  onClick={exportJSONBackup}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-navy text-yellow text-xs font-bold hover:bg-crimson transition"
                >
                  <FaDownload /> Download JSON Backup
                </button>
              </div>

              <div className="bg-white border border-navy/10 rounded-3xl p-6 shadow-card space-y-4">
                <h2 className="font-display text-xl font-bold text-crimson">
                  Restore Workspace Defaults
                </h2>
                <p className="text-sm text-slate-600">
                  Restore the admin console back to the default SSC–FORTIS council records.
                </p>
                <button
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-crimson/10 text-crimson hover:bg-crimson hover:text-white text-xs font-bold transition"
                >
                  <FaRedo /> Reset to Defaults
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

/* ============================================================
   HELPER COMPONENTS
============================================================ */

function StatCard({ label, value, sub, accent }) {
  return (
    <div className="bg-white border border-navy/10 rounded-3xl p-5 shadow-card">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
        {label}
      </p>
      <p className={`font-display text-2xl sm:text-3xl font-extrabold mt-2 ${accent}`}>
        {value}
      </p>
      <p className="text-xs text-slate-500 mt-1">{sub}</p>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles =
    status === "Approved"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : status === "Rejected"
      ? "bg-crimson/10 text-crimson border-crimson/20"
      : "bg-amber-50 text-amber-700 border-amber-200";
  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold border ${styles}`}
    >
      {status}
    </span>
  );
}
