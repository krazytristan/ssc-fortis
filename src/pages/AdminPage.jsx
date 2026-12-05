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
  FaEdit,
  FaSave,
  FaGlobe,
  FaBuilding,
  FaProjectDiagram,
  FaImages,
  FaFilePdf,
  FaClipboardCheck,
  FaWallet,
  FaHistory,
} from "react-icons/fa";
import {
  loadAdminState,
  saveAdminState,
  resetAdminState,
  appendAuditLog,
  STORE_EVENT,
} from "../utils/adminStore";
import {
  OrganizationsModule,
  ProjectsModule,
  DocumentsModule,
  GalleryModule,
  ProposalsModule,
  FinanceModule,
  RbacAndLogsModule,
} from "../components/admin/AdminModules";

const ADMIN_AUTH_KEY = "ssc_admin_authenticated";
const ADMIN_EMAIL =
  process.env.REACT_APP_ADMIN_EMAIL || "trstnjorge@gmail.com";
const ADMIN_PASSCODE =
  process.env.REACT_APP_ADMIN_PASSCODE || "cuarterotristanjorge2026$";

const NAV_GROUPS = [
  {
    group: null,
    items: [{ id: "overview", label: "Dashboard", icon: <FaChartPie /> }],
  },
  {
    group: "WEBSITE MANAGEMENT",
    items: [
      { id: "site", label: "Homepage & Hero", icon: <FaGlobe /> },
      { id: "announcements", label: "Announcements & News", icon: <FaBullhorn /> },
      { id: "events", label: "Events & Activities", icon: <FaCalendarAlt /> },
      { id: "projects", label: "Projects & Programs", icon: <FaProjectDiagram /> },
      { id: "gallery", label: "Gallery", icon: <FaImages /> },
      { id: "documents", label: "Documents", icon: <FaFilePdf /> },
      { id: "officers", label: "SSC Officers", icon: <FaUsers /> },
    ],
  },
  {
    group: "ORGANIZATION MANAGEMENT",
    items: [
      { id: "organizations", label: "Organizations", icon: <FaBuilding /> },
      { id: "memberships", label: "Membership", icon: <FaIdBadge /> },
    ],
  },
  {
    group: "OPERATIONS & FINANCE",
    items: [
      { id: "proposals", label: "Approvals & Proposals", icon: <FaClipboardCheck /> },
      { id: "finance", label: "Finance & Collections", icon: <FaWallet /> },
    ],
  },
  {
    group: "COMMUNICATIONS",
    items: [{ id: "inquiries", label: "Messages & Inquiries", icon: <FaInbox /> }],
  },
  {
    group: "SYSTEM ADMINISTRATION",
    items: [
      { id: "rbac", label: "Roles & Users", icon: <FaShieldAlt /> },
      { id: "audit", label: "Audit Logs", icon: <FaHistory /> },
      { id: "settings", label: "System Settings", icon: <FaCog /> },
    ],
  },
];

/* ============================================================
   ADMIN LOGIN GATE
============================================================ */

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
      setError("Invalid email or passcode. Please verify your credentials.");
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
              placeholder="Enter council email"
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
  const [savedToast, setSavedToast] = useState("");

  // Filters
  const [memberFilter, setMemberFilter] = useState("All");
  const [inquiryFilter, setInquiryFilter] = useState("All");

  // Edit IDs
  const [editingAnnId, setEditingAnnId] = useState(null);
  const [editAnnDraft, setEditAnnDraft] = useState({});

  const [editingEvtId, setEditingEvtId] = useState(null);
  const [editEvtDraft, setEditEvtDraft] = useState({});

  const [editingOfficerId, setEditingOfficerId] = useState(null);
  const [editOfficerDraft, setEditOfficerDraft] = useState({});

  // Create forms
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
    photo: "assets/ssc-logo.png",
  });

  const notifySaved = (msg = "Changes saved to live site") => {
    setSavedToast(msg);
    setTimeout(() => setSavedToast(""), 2500);
  };

  useEffect(() => {
    const sync = () => setState(loadAdminState());
    window.addEventListener("storage", sync);
    window.addEventListener(STORE_EVENT, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(STORE_EVENT, sync);
    };
  }, []);

  const commitState = (updater, toastMsg, moduleName = "System") => {
    setState((prev) => {
      const updated = typeof updater === "function" ? updater(prev) : updater;
      const next = toastMsg
        ? appendAuditLog(updated, {
            actor: ADMIN_EMAIL,
            module: moduleName,
            action: toastMsg,
          })
        : updated;
      saveAdminState(next);
      return next;
    });
    if (toastMsg) notifySaved(toastMsg);
  };

  const metrics = useMemo(() => {
    const approved = state.memberships.filter((m) => m.status === "Approved");
    const pending = state.memberships.filter((m) => m.status === "Pending");
    const openInquiries = state.inquiries.filter((i) => i.status === "Open");
    const activeEvents = state.events.filter((e) => e.status !== "Completed");
    const publishedAnn = state.announcements.filter(
      (a) => a.status === "Published"
    );
    const activeOfficers = state.officers.filter((o) => o.active !== false);
    const totalRevenue = approved.reduce((sum, m) => sum + (m.amount || 0), 0);

    return {
      approvedCount: approved.length,
      pendingCount: pending.length,
      openInquiriesCount: openInquiries.length,
      activeEventsCount: activeEvents.length,
      publishedAnnCount: publishedAnn.length,
      activeOfficersCount: activeOfficers.length,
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

  /* ================= SITE & HERO HANDLERS ================= */

  const handleSiteSave = (e) => {
    e.preventDefault();
    saveAdminState(state);
    notifySaved("Site & Featured Event updated on live website");
  };

  /* ================= MEMBERSHIP HANDLERS ================= */

  const updateMembershipStatus = (id, status) => {
    commitState(
      (prev) => ({
        ...prev,
        memberships: prev.memberships.map((m) =>
          m.id === id ? { ...m, status } : m
        ),
      }),
      `Membership marked as ${status}`
    );
  };

  const exportMembersCSV = () => {
    const headers = [
      "ID",
      "Full Name",
      "USN",
      "Course / Program",
      "Year Level",
      "Email",
      "Amount",
      "Mode of Payment",
      "GCash Name",
      "GCash Number",
      "Payment Date & Time",
      "Reference",
      "Proof File",
      "Submitted At",
      "Status",
    ];
    const rows = state.memberships.map((m) => [
      m.id,
      m.studentName,
      m.studentId,
      m.program,
      m.yearLevel || "",
      m.email || "",
      m.amount,
      m.method,
      m.gcashName || "",
      m.gcashNumber || "",
      m.paymentDateTime || "",
      m.reference,
      m.proofName || "",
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

  /* ================= ANNOUNCEMENT HANDLERS ================= */

  const addAnnouncement = (e) => {
    e.preventDefault();
    if (!newAnn.title.trim()) return;
    commitState(
      (prev) => ({
        ...prev,
        announcements: [
          {
            id: `ann-${Date.now()}`,
            ...newAnn,
            status: "Published",
          },
          ...prev.announcements,
        ],
      }),
      "Announcement published to live site"
    );
    setNewAnn({ title: "", date: "", category: "SSC News", description: "" });
  };

  const saveEditAnnouncement = (id) => {
    commitState(
      (prev) => ({
        ...prev,
        announcements: prev.announcements.map((a) =>
          a.id === id ? { ...a, ...editAnnDraft } : a
        ),
      }),
      "Announcement updated"
    );
    setEditingAnnId(null);
  };

  const toggleAnnouncementStatus = (id) => {
    commitState(
      (prev) => ({
        ...prev,
        announcements: prev.announcements.map((a) =>
          a.id === id
            ? {
                ...a,
                status: a.status === "Published" ? "Scheduled" : "Published",
              }
            : a
        ),
      }),
      "Announcement status updated"
    );
  };

  const deleteAnnouncement = (id) => {
    commitState(
      (prev) => ({
        ...prev,
        announcements: prev.announcements.filter((a) => a.id !== id),
      }),
      "Announcement removed"
    );
  };

  /* ================= EVENT HANDLERS ================= */

  const addEvent = (e) => {
    e.preventDefault();
    if (!newEvt.title.trim()) return;
    commitState(
      (prev) => ({
        ...prev,
        events: [{ id: `evt-${Date.now()}`, ...newEvt }, ...prev.events],
      }),
      "Event added to live site"
    );
    setNewEvt({
      title: "",
      date: "To Be Announced",
      status: "Upcoming",
      description: "",
    });
  };

  const saveEditEvent = (id) => {
    commitState(
      (prev) => ({
        ...prev,
        events: prev.events.map((ev) =>
          ev.id === id ? { ...ev, ...editEvtDraft } : ev
        ),
      }),
      "Event updated on live site"
    );
    setEditingEvtId(null);
  };

  const updateEventStatus = (id, status) => {
    commitState(
      (prev) => ({
        ...prev,
        events: prev.events.map((ev) =>
          ev.id === id ? { ...ev, status } : ev
        ),
      }),
      "Event status updated"
    );
  };

  const deleteEvent = (id) => {
    commitState(
      (prev) => ({
        ...prev,
        events: prev.events.filter((ev) => ev.id !== id),
      }),
      "Event removed"
    );
  };

  /* ================= OFFICER HANDLERS ================= */

  const addOfficer = (e) => {
    e.preventDefault();
    if (!newOfficer.name.trim() || !newOfficer.role.trim()) return;
    commitState(
      (prev) => ({
        ...prev,
        officers: [
          ...prev.officers,
          { id: `off-${Date.now()}`, ...newOfficer, active: true },
        ],
      }),
      "Officer added to live roster"
    );
    setNewOfficer({
      name: "",
      role: "",
      type: "Officer",
      photo: "assets/ssc-logo.png",
    });
  };

  const saveEditOfficer = (id) => {
    commitState(
      (prev) => ({
        ...prev,
        officers: prev.officers.map((o) =>
          o.id === id ? { ...o, ...editOfficerDraft } : o
        ),
      }),
      "Officer updated on live roster"
    );
    setEditingOfficerId(null);
  };

  const toggleOfficerActive = (id) => {
    commitState(
      (prev) => ({
        ...prev,
        officers: prev.officers.map((o) =>
          o.id === id ? { ...o, active: !o.active } : o
        ),
      }),
      "Officer visibility updated"
    );
  };

  const deleteOfficer = (id) => {
    commitState(
      (prev) => ({
        ...prev,
        officers: prev.officers.filter((o) => o.id !== id),
      }),
      "Officer removed"
    );
  };

  /* ================= INQUIRY & BACKUP HANDLERS ================= */

  const toggleInquiryStatus = (id) => {
    commitState(
      (prev) => ({
        ...prev,
        inquiries: prev.inquiries.map((inq) =>
          inq.id === id
            ? { ...inq, status: inq.status === "Open" ? "Resolved" : "Open" }
            : inq
        ),
      }),
      "Inquiry status updated"
    );
  };

  const exportJSONBackup = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ssc-fortis-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setState(resetAdminState());
    notifySaved("Restored default council content");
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

  const liveCounts = [
    {
      label: "Published Announcements",
      count: metrics.publishedAnnCount,
      max: Math.max(state.announcements.length, 1),
    },
    {
      label: "Active Events",
      count: metrics.activeEventsCount,
      max: Math.max(state.events.length, 1),
    },
    {
      label: "Active Officers",
      count: metrics.activeOfficersCount,
      max: Math.max(state.officers.length, 1),
    },
    {
      label: "Approved Memberships",
      count: metrics.approvedCount,
      max: Math.max(state.memberships.length, 1),
    },
    {
      label: "Open Inquiries",
      count: metrics.openInquiriesCount,
      max: Math.max(state.inquiries.length, 1),
    },
  ];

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

        <nav className="flex-1 px-3 py-4 space-y-4 overflow-y-auto">
          {NAV_GROUPS.map((grp, gIdx) => (
            <div key={gIdx} className="space-y-1">
              {grp.group && (
                <p className="px-4 pt-2 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ivory/45">
                  {grp.group}
                </p>
              )}
              {grp.items.map((item) => {
                const active = tab === item.id;
                const badge = badgeFor(item.id);
                return (
                  <button
                    key={item.id}
                    onClick={() => setTab(item.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                      active
                        ? "bg-crimson text-yellow shadow-sm"
                        : "text-ivory/75 hover:bg-white/10 hover:text-ivory"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <span className="text-sm shrink-0">{item.icon}</span>
                      <span className="truncate">{item.label}</span>
                    </span>
                    {badge && (
                      <span className="px-2 py-0.5 rounded-full bg-yellow text-crimson text-[10px] font-extrabold">
                        {badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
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
              <nav className="flex-1 px-3 py-4 space-y-4 overflow-y-auto">
                {NAV_GROUPS.map((grp, gIdx) => (
                  <div key={gIdx} className="space-y-1">
                    {grp.group && (
                      <p className="px-4 pt-2 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ivory/45">
                        {grp.group}
                      </p>
                    )}
                    {grp.items.map((item) => {
                      const active = tab === item.id;
                      const badge = badgeFor(item.id);
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            setTab(item.id);
                            setSidebarOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                            active
                              ? "bg-crimson text-yellow"
                              : "text-ivory/80 hover:bg-white/10"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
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
                  </div>
                ))}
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
                {tab === "site" ? "Site & Hero" : tab}
              </h1>
              <p className="text-xs text-slate-500 hidden sm:block">
                Supreme Student Council • Live Website Management
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {savedToast && (
              <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                <FaCheck className="text-[10px]" /> {savedToast}
              </span>
            )}

            <div className="relative flex-1 sm:w-60">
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
                  sub="Awaiting review"
                  accent="text-amber-600"
                />
                <StatCard
                  label="Active Programs"
                  value={metrics.activeEventsCount}
                  sub={`${metrics.publishedAnnCount} published announcements`}
                  accent="text-crimson"
                />
                <StatCard
                  label="Open Inquiries"
                  value={metrics.openInquiriesCount}
                  sub={`${metrics.activeOfficersCount} active officers`}
                  accent="text-navy"
                />
              </div>

              <div className="grid lg:grid-cols-12 gap-6">
                {/* REAL LIVE COUNTS BREAKDOWN */}
                <div className="lg:col-span-7 bg-white border border-navy/10 rounded-3xl p-6 shadow-card">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="font-display text-lg font-bold text-navy">
                        Live Content & Operations
                      </h2>
                      <p className="text-xs text-slate-500">
                        Real-time counts from your active website data
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                      ● Live Sync
                    </span>
                  </div>

                  <div className="space-y-4">
                    {liveCounts.map((item) => {
                      const pct = Math.min(
                        100,
                        Math.round((item.count / item.max) * 100)
                      );
                      return (
                        <div key={item.label} className="space-y-1.5">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="text-navy">{item.label}</span>
                            <span className="text-crimson font-bold">
                              {item.count}
                            </span>
                          </div>
                          <div className="h-2.5 rounded-full bg-ivory border border-navy/10 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-crimson to-navy rounded-full transition-all duration-500"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* SYSTEM HEALTH */}
                <div className="lg:col-span-5 bg-white border border-navy/10 rounded-3xl p-6 shadow-card flex flex-col justify-between">
                  <div>
                    <h2 className="font-display text-lg font-bold text-navy mb-1">
                      Website Module Status
                    </h2>
                    <p className="text-xs text-slate-500 mb-5">
                      Live components connected to Admin Store
                    </p>

                    <div className="space-y-3">
                      {[
                        { name: "Hero & Featured Spotlight", status: "Live Sync" },
                        { name: "Announcements & SSC News", status: "Live Sync" },
                        { name: "Events & Programs", status: "Live Sync" },
                        { name: "Officers Roster", status: "Live Sync" },
                        { name: "Membership & Contact Capture", status: "Active" },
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
            </div>
          )}

          {/* ==================== SITE & HERO ==================== */}
          {tab === "site" && (
            <form onSubmit={handleSiteSave} className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white border border-navy/10 rounded-3xl p-6 shadow-card space-y-4">
                <h2 className="font-display text-lg font-bold text-navy">
                  Hero Section Content
                </h2>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    Eyebrow Badge
                  </label>
                  <input
                    type="text"
                    value={state.siteSettings.eyebrow}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        siteSettings: {
                          ...prev.siteSettings,
                          eyebrow: e.target.value,
                        },
                      }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm focus:outline-none focus:border-crimson"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                      Hero Title
                    </label>
                    <input
                      type="text"
                      value={state.siteSettings.heroTitle}
                      onChange={(e) =>
                        setState((prev) => ({
                          ...prev,
                          siteSettings: {
                            ...prev.siteSettings,
                            heroTitle: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm focus:outline-none focus:border-crimson"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                      Highlight Word
                    </label>
                    <input
                      type="text"
                      value={state.siteSettings.heroHighlight}
                      onChange={(e) =>
                        setState((prev) => ({
                          ...prev,
                          siteSettings: {
                            ...prev.siteSettings,
                            heroHighlight: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm focus:outline-none focus:border-crimson"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    Hero Subtitle
                  </label>
                  <textarea
                    rows="3"
                    value={state.siteSettings.heroSubtitle}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        siteSettings: {
                          ...prev.siteSettings,
                          heroSubtitle: e.target.value,
                        },
                      }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm focus:outline-none focus:border-crimson"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                      Academic Year
                    </label>
                    <input
                      type="text"
                      value={state.siteSettings.academicYear}
                      onChange={(e) =>
                        setState((prev) => ({
                          ...prev,
                          siteSettings: {
                            ...prev.siteSettings,
                            academicYear: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm focus:outline-none focus:border-crimson"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                      Council Badge
                    </label>
                    <input
                      type="text"
                      value={state.siteSettings.councilBadge}
                      onChange={(e) =>
                        setState((prev) => ({
                          ...prev,
                          siteSettings: {
                            ...prev.siteSettings,
                            councilBadge: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm focus:outline-none focus:border-crimson"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white border border-navy/10 rounded-3xl p-6 shadow-card space-y-4 flex flex-col justify-between">
                <div className="space-y-4">
                  <h2 className="font-display text-lg font-bold text-navy">
                    Featured Event Spotlight
                  </h2>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                      Event Title
                    </label>
                    <input
                      type="text"
                      value={state.featuredEvent.title}
                      onChange={(e) =>
                        setState((prev) => ({
                          ...prev,
                          featuredEvent: {
                            ...prev.featuredEvent,
                            title: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm focus:outline-none focus:border-crimson"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                        Display Date
                      </label>
                      <input
                        type="text"
                        value={state.featuredEvent.date}
                        onChange={(e) =>
                          setState((prev) => ({
                            ...prev,
                            featuredEvent: {
                              ...prev.featuredEvent,
                              date: e.target.value,
                            },
                          }))
                        }
                        className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm focus:outline-none focus:border-crimson"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                        Countdown Target (ISO)
                      </label>
                      <input
                        type="text"
                        value={state.featuredEvent.targetDate}
                        onChange={(e) =>
                          setState((prev) => ({
                            ...prev,
                            featuredEvent: {
                              ...prev.featuredEvent,
                              targetDate: e.target.value,
                            },
                          }))
                        }
                        className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm focus:outline-none focus:border-crimson"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                      Description
                    </label>
                    <textarea
                      rows="3"
                      value={state.featuredEvent.description}
                      onChange={(e) =>
                        setState((prev) => ({
                          ...prev,
                          featuredEvent: {
                            ...prev.featuredEvent,
                            description: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm focus:outline-none focus:border-crimson"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-crimson hover:bg-navy text-yellow font-bold py-3.5 rounded-full text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
                >
                  <FaSave /> Save & Apply to Live Website
                </button>
              </div>
            </form>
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
                    className="bg-white border border-navy/10 rounded-3xl p-6 shadow-card"
                  >
                    {editingAnnId === a.id ? (
                      <div className="space-y-3">
                        <div className="grid sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            value={editAnnDraft.title}
                            onChange={(e) =>
                              setEditAnnDraft({
                                ...editAnnDraft,
                                title: e.target.value,
                              })
                            }
                            className="px-3.5 py-2 rounded-xl bg-ivory border border-navy/15 text-sm font-bold"
                          />
                          <input
                            type="text"
                            value={editAnnDraft.date}
                            onChange={(e) =>
                              setEditAnnDraft({
                                ...editAnnDraft,
                                date: e.target.value,
                              })
                            }
                            className="px-3.5 py-2 rounded-xl bg-ivory border border-navy/15 text-sm"
                          />
                        </div>
                        <textarea
                          rows="2"
                          value={editAnnDraft.description}
                          onChange={(e) =>
                            setEditAnnDraft({
                              ...editAnnDraft,
                              description: e.target.value,
                            })
                          }
                          className="w-full px-3.5 py-2 rounded-xl bg-ivory border border-navy/15 text-sm"
                        />
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => setEditingAnnId(null)}
                            className="px-4 py-1.5 rounded-full bg-slate-100 text-slate-600 text-xs font-bold"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => saveEditAnnouncement(a.id)}
                            className="px-4 py-1.5 rounded-full bg-crimson text-yellow text-xs font-bold flex items-center gap-1.5"
                          >
                            <FaSave /> Save
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className="px-2.5 py-0.5 rounded-full bg-navy/10 text-navy text-[10px] font-bold uppercase">
                              {a.category}
                            </span>
                            <span className="text-xs text-slate-500">
                              {a.date}
                            </span>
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
                            onClick={() => {
                              setEditingAnnId(a.id);
                              setEditAnnDraft({ ...a });
                            }}
                            aria-label="Edit Announcement"
                            className="w-8 h-8 rounded-full bg-navy/10 text-navy hover:bg-navy hover:text-yellow flex items-center justify-center transition"
                          >
                            <FaEdit className="text-xs" />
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
                    )}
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
                    {editingEvtId === ev.id ? (
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={editEvtDraft.title}
                          onChange={(e) =>
                            setEditEvtDraft({
                              ...editEvtDraft,
                              title: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-ivory border border-navy/15 text-sm font-bold"
                        />
                        <input
                          type="text"
                          value={editEvtDraft.date}
                          onChange={(e) =>
                            setEditEvtDraft({
                              ...editEvtDraft,
                              date: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-ivory border border-navy/15 text-xs"
                        />
                        <textarea
                          rows="3"
                          value={editEvtDraft.description}
                          onChange={(e) =>
                            setEditEvtDraft({
                              ...editEvtDraft,
                              description: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-ivory border border-navy/15 text-xs"
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setEditingEvtId(null)}
                            className="px-3 py-1.5 rounded-full bg-slate-100 text-xs font-bold"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => saveEditEvent(ev.id)}
                            className="px-3 py-1.5 rounded-full bg-crimson text-yellow text-xs font-bold flex items-center gap-1"
                          >
                            <FaSave /> Save
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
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
                        <div className="flex justify-end gap-3">
                          <button
                            onClick={() => {
                              setEditingEvtId(ev.id);
                              setEditEvtDraft({ ...ev });
                            }}
                            className="text-xs font-semibold text-navy hover:underline flex items-center gap-1"
                          >
                            <FaEdit className="text-[10px]" /> Edit
                          </button>
                          <button
                            onClick={() => deleteEvent(ev.id)}
                            className="text-xs font-semibold text-crimson hover:underline flex items-center gap-1"
                          >
                            <FaTrash className="text-[10px]" /> Remove
                          </button>
                        </div>
                      </>
                    )}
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
                <input
                  type="text"
                  placeholder="Photo Path (e.g. assets/ssc-logo.png)"
                  value={newOfficer.photo}
                  onChange={(e) =>
                    setNewOfficer({ ...newOfficer, photo: e.target.value })
                  }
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
                    className="bg-white border border-navy/10 rounded-2xl p-5 shadow-card"
                  >
                    {editingOfficerId === o.id ? (
                      <div className="space-y-2.5">
                        <input
                          type="text"
                          value={editOfficerDraft.name}
                          onChange={(e) =>
                            setEditOfficerDraft({
                              ...editOfficerDraft,
                              name: e.target.value,
                            })
                          }
                          className="w-full px-3 py-1.5 rounded-xl bg-ivory border border-navy/15 text-xs font-bold"
                        />
                        <input
                          type="text"
                          value={editOfficerDraft.role}
                          onChange={(e) =>
                            setEditOfficerDraft({
                              ...editOfficerDraft,
                              role: e.target.value,
                            })
                          }
                          className="w-full px-3 py-1.5 rounded-xl bg-ivory border border-navy/15 text-xs"
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setEditingOfficerId(null)}
                            className="px-3 py-1 rounded-full bg-slate-100 text-xs font-bold"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => saveEditOfficer(o.id)}
                            className="px-3 py-1 rounded-full bg-crimson text-yellow text-xs font-bold flex items-center gap-1"
                          >
                            <FaSave /> Save
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-3">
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
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            onClick={() => toggleOfficerActive(o.id)}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                              o.active
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            {o.active ? "Active" : "Hidden"}
                          </button>
                          <button
                            onClick={() => {
                              setEditingOfficerId(o.id);
                              setEditOfficerDraft({ ...o });
                            }}
                            aria-label="Edit Officer"
                            className="w-8 h-8 rounded-full bg-navy/10 text-navy hover:bg-navy hover:text-yellow flex items-center justify-center transition"
                          >
                            <FaEdit className="text-xs" />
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
                    )}
                  </div>
                ))}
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
                  disabled={state.memberships.length === 0}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy text-yellow text-xs font-bold hover:bg-crimson transition disabled:opacity-40"
                >
                  <FaDownload className="text-[11px]" /> Export CSV
                </button>
              </div>

              <div className="bg-white border border-navy/10 rounded-3xl shadow-card overflow-hidden">
                {filteredMembers.length === 0 ? (
                  <div className="p-12 text-center">
                    <FaIdBadge className="text-4xl text-navy/20 mx-auto mb-3" />
                    <p className="font-display text-lg font-bold text-navy">
                      No Membership Submissions Yet
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Real student membership uploads from the website will appear here automatically.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-ivory border-b border-navy/10 text-[11px] uppercase tracking-wider text-slate-500">
                          <th className="py-3.5 px-5">Student & USN</th>
                          <th className="py-3.5 px-4">Program & Year</th>
                          <th className="py-3.5 px-4">Payment Details</th>
                          <th className="py-3.5 px-4">Date & Proof</th>
                          <th className="py-3.5 px-4">Status</th>
                          <th className="py-3.5 px-5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-navy/10">
                        {filteredMembers.map((m) => (
                          <tr key={m.id} className="hover:bg-ivory/60 transition">
                            <td className="py-3.5 px-5">
                              <p className="font-bold text-navy">
                                {m.studentName}
                              </p>
                              <p className="text-xs text-slate-500">
                                USN: {m.studentId}
                              </p>
                              {m.email && (
                                <p className="text-[11px] text-crimson">
                                  {m.email}
                                </p>
                              )}
                            </td>
                            <td className="py-3.5 px-4 text-xs">
                              <p className="font-bold text-navy">{m.program}</p>
                              <p className="text-slate-500">{m.yearLevel || "—"}</p>
                            </td>
                            <td className="py-3.5 px-4 text-xs text-slate-600">
                              <p className="font-bold text-navy">
                                {m.method} • ₱{m.amount}
                              </p>
                              {m.method === "GCash" && m.gcashName && (
                                <p className="text-[11px]">
                                  {m.gcashName} ({m.gcashNumber})
                                </p>
                              )}
                              <p className="font-mono text-[11px] text-slate-500">
                                Ref: {m.reference}
                              </p>
                            </td>
                            <td className="py-3.5 px-4 text-xs text-slate-500">
                              <p>{m.paymentDateTime || m.submittedAt}</p>
                              {m.proofName && (
                                <p className="text-[11px] text-navy font-medium truncate max-w-[140px]">
                                  📎 {m.proofName}
                                </p>
                              )}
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
                )}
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

              {filteredInquiries.length === 0 ? (
                <div className="bg-white border border-navy/10 rounded-3xl p-12 text-center shadow-card">
                  <FaInbox className="text-4xl text-navy/20 mx-auto mb-3" />
                  <p className="font-display text-lg font-bold text-navy">
                    No Student Inquiries Yet
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Messages submitted through the website Contact form will appear here.
                  </p>
                </div>
              ) : (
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
              )}
            </div>
          )}

          {/* ==================== ORGANIZATIONS ==================== */}
          {tab === "organizations" && (
            <OrganizationsModule state={state} commitState={commitState} />
          )}

          {/* ==================== PROJECTS ==================== */}
          {tab === "projects" && (
            <ProjectsModule state={state} commitState={commitState} />
          )}

          {/* ==================== DOCUMENTS ==================== */}
          {tab === "documents" && (
            <DocumentsModule state={state} commitState={commitState} />
          )}

          {/* ==================== GALLERY ==================== */}
          {tab === "gallery" && (
            <GalleryModule state={state} commitState={commitState} />
          )}

          {/* ==================== PROPOSALS ==================== */}
          {tab === "proposals" && (
            <ProposalsModule state={state} commitState={commitState} />
          )}

          {/* ==================== FINANCE ==================== */}
          {tab === "finance" && (
            <FinanceModule state={state} commitState={commitState} />
          )}

          {/* ==================== RBAC & AUDIT ==================== */}
          {tab === "rbac" && (
            <RbacAndLogsModule state={state} commitState={commitState} mode="rbac" />
          )}
          {tab === "audit" && (
            <RbacAndLogsModule state={state} commitState={commitState} mode="audit" />
          )}

          {/* ==================== SETTINGS ==================== */}
          {tab === "settings" && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-navy/10 rounded-3xl p-6 shadow-card space-y-4">
                <h2 className="font-display text-xl font-bold text-navy">
                  Data Backup & Export
                </h2>
                <p className="text-sm text-slate-600">
                  Download a complete JSON snapshot of your live site settings, announcements, events, officers, and submissions.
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
                  Restore all site content back to the original SSC–FORTIS defaults and clear local submissions.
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
