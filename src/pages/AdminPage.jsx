import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  BadgeCheck,
  Megaphone,
  Calendar,
  Users,
  Inbox,
  Settings,
  LogOut,
  Menu,
  X,
  Search,
  Check,
  Ban,
  Plus,
  Trash2,
  Download,
  ExternalLink,
  Lock,
  Shield,
  Mail,
  RotateCcw,
  Eye,
  EyeOff,
  Pencil,
  Save,
  Globe,
  Building2,
  FolderKanban,
  Images,
  FileText,
  ClipboardCheck,
  Wallet,
  History,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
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
import {
  ADMIN_CARD,
  ADMIN_INPUT,
  ADMIN_TEXTAREA,
  ADMIN_BTN_PRIMARY,
  Pagination,
} from "../components/admin/AdminUI";

const ADMIN_AUTH_KEY = "ssc_admin_authenticated";
const ADMIN_EMAIL =
  process.env.REACT_APP_ADMIN_EMAIL || "trstnjorge@gmail.com";
const ADMIN_PASSCODE =
  process.env.REACT_APP_ADMIN_PASSCODE || "cuarterotristanjorge2026$";

const NAV_GROUPS = [
  {
    group: null,
    items: [{ id: "overview", label: "Dashboard", icon: <LayoutDashboard size={18} /> }],
  },
  {
    group: "WEBSITE MANAGEMENT",
    items: [
      { id: "site", label: "Homepage & Hero", icon: <Globe size={18} /> },
      { id: "announcements", label: "Announcements & News", icon: <Megaphone size={18} /> },
      { id: "events", label: "Events & Activities", icon: <Calendar size={18} /> },
      { id: "projects", label: "Projects & Programs", icon: <FolderKanban size={18} /> },
      { id: "gallery", label: "Gallery", icon: <Images size={18} /> },
      { id: "documents", label: "Documents", icon: <FileText size={18} /> },
      { id: "officers", label: "SSC Officers", icon: <Users size={18} /> },
    ],
  },
  {
    group: "ORGANIZATION MANAGEMENT",
    items: [
      { id: "organizations", label: "Organizations", icon: <Building2 size={18} /> },
      { id: "memberships", label: "Membership", icon: <BadgeCheck size={18} /> },
    ],
  },
  {
    group: "OPERATIONS & FINANCE",
    items: [
      { id: "proposals", label: "Approvals & Proposals", icon: <ClipboardCheck size={18} /> },
      { id: "finance", label: "Finance & Collections", icon: <Wallet size={18} /> },
    ],
  },
  {
    group: "COMMUNICATIONS",
    items: [{ id: "inquiries", label: "Messages & Inquiries", icon: <Inbox size={18} /> }],
  },
  {
    group: "SYSTEM ADMINISTRATION",
    items: [
      { id: "rbac", label: "User & Role Management", icon: <Shield size={18} /> },
      { id: "audit", label: "Audit Logs", icon: <History size={18} /> },
      { id: "settings", label: "System Settings", icon: <Settings size={18} /> },
    ],
  },
];

const PAGE_TITLES = {
  overview: "Dashboard Overview",
  site: "Homepage & Hero Settings",
  announcements: "Announcements & News",
  events: "Events & Activities",
  projects: "Projects & Programs",
  gallery: "Gallery Management",
  documents: "Documents Repository",
  officers: "SSC Officers",
  organizations: "Organization Management",
  memberships: "Membership Records",
  proposals: "Approvals & Proposals",
  finance: "Finance & Collections",
  inquiries: "Messages & Inquiries",
  rbac: "User & Role Management",
  audit: "Audit Logs",
  settings: "System Settings",
};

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
    <div className="min-h-screen bg-slate-50 font-admin text-[14px] text-slate-800 flex items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
      >
        <div className="bg-maroon text-white px-7 py-6 border-b border-yellow/30 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-white/10 border border-yellow/40 p-1.5 flex items-center justify-center shrink-0">
            <img
              src={`${process.env.PUBLIC_URL}/assets/ssc-logo.png`}
              alt="SSC Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-yellow font-semibold">
              SSC–FORTIS Console
            </p>
            <h1 className="text-[22px] font-bold text-white leading-tight">
              Admin Portal
            </h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-7 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Council Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter council email"
              autoComplete="username"
              required
              className={ADMIN_INPUT}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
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
                className={`${ADMIN_INPUT} pr-11`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide passcode" : "Show passcode"}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-xs font-semibold text-maroon bg-maroon/10 px-3.5 py-2.5 rounded-xl">
              {error}
            </p>
          )}

          <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
            <Shield size={16} className="text-maroon shrink-0" />
            <span>Authorized Supreme Student Council officers only.</span>
          </div>

          <button type="submit" className={`${ADMIN_BTN_PRIMARY} w-full h-11`}>
            <Lock size={16} className="text-yellow" /> Sign In to Dashboard
          </button>

          <div className="pt-2 text-center">
            <Link
              to="/"
              className="text-xs font-semibold text-slate-500 hover:text-maroon transition"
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
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState("");
  const [savedToast, setSavedToast] = useState("");

  // Filters & Pagination
  const [memberFilter, setMemberFilter] = useState("All");
  const [memberPage, setMemberPage] = useState(1);
  const [officerPage, setOfficerPage] = useState(1);
  const [inquiryFilter, setInquiryFilter] = useState("All");

  // Edit drafts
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

  const notifySaved = (msg = "Changes saved") => {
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

  /* ================= HANDLERS ================= */

  const handleSiteSave = (e) => {
    e.preventDefault();
    saveAdminState(state);
    notifySaved("Site & Hero settings updated");
  };

  const updateMembershipStatus = (id, status) => {
    commitState(
      (prev) => ({
        ...prev,
        memberships: prev.memberships.map((m) =>
          m.id === id ? { ...m, status } : m
        ),
      }),
      `Membership marked as ${status}`,
      "Membership"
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
      `Published announcement: ${newAnn.title}`,
      "Announcements"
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
      "Updated announcement",
      "Announcements"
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
      "Toggled announcement status",
      "Announcements"
    );
  };

  const deleteAnnouncement = (id) => {
    commitState(
      (prev) => ({
        ...prev,
        announcements: prev.announcements.filter((a) => a.id !== id),
      }),
      "Deleted announcement",
      "Announcements"
    );
  };

  const addEvent = (e) => {
    e.preventDefault();
    if (!newEvt.title.trim()) return;
    commitState(
      (prev) => ({
        ...prev,
        events: [{ id: `evt-${Date.now()}`, ...newEvt }, ...prev.events],
      }),
      `Added event: ${newEvt.title}`,
      "Events"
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
      "Updated event",
      "Events"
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
      `Updated event status to ${status}`,
      "Events"
    );
  };

  const deleteEvent = (id) => {
    commitState(
      (prev) => ({
        ...prev,
        events: prev.events.filter((ev) => ev.id !== id),
      }),
      "Deleted event",
      "Events"
    );
  };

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
      `Added officer: ${newOfficer.name}`,
      "Officers"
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
      "Updated officer details",
      "Officers"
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
      "Toggled officer visibility",
      "Officers"
    );
  };

  const deleteOfficer = (id) => {
    commitState(
      (prev) => ({
        ...prev,
        officers: prev.officers.filter((o) => o.id !== id),
      }),
      "Removed officer",
      "Officers"
    );
  };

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
      "Updated inquiry status",
      "Communications"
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
    notifySaved("Restored default council records");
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

  const memberPageSize = 8;
  const pagedMembers = filteredMembers.slice(
    (memberPage - 1) * memberPageSize,
    memberPage * memberPageSize
  );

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

  const officerPageSize = 8;
  const pagedOfficers = filteredOfficers.slice(
    (officerPage - 1) * officerPageSize,
    officerPage * officerPageSize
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
      label: "Recognized Organizations",
      count: state.organizations.length,
      max: Math.max(state.organizations.length, 1),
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
  ];

  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-800 font-admin text-[14px] flex overflow-x-hidden">
      {/* DESKTOP MAROON SIDEBAR (260px expanded / 76px collapsed) */}
      <aside
        className={`hidden lg:flex lg:flex-col bg-maroon text-white shrink-0 transition-all duration-300 border-r border-black/10 ${
          collapsed ? "lg:w-[76px]" : "lg:w-[260px]"
        }`}
      >
        <div className="h-[70px] px-4 border-b border-white/15 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-white/10 border border-yellow/40 p-1.5 flex items-center justify-center shrink-0">
              <img
                src={`${process.env.PUBLIC_URL}/assets/ssc-logo.png`}
                alt="SSC Logo"
                className="w-full h-full object-contain"
              />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-[0.14em] text-yellow truncate">
                  SSC–FORTIS
                </p>
                <p className="text-[11px] text-white/70 truncate">
                  Admin Platform
                </p>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label="Toggle Sidebar"
            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 transition"
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        <nav className="flex-1 px-2.5 py-4 space-y-4 overflow-y-auto">
          {NAV_GROUPS.map((grp, gIdx) => (
            <div key={gIdx} className="space-y-1">
              {grp.group && !collapsed && (
                <p className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/50">
                  {grp.group}
                </p>
              )}
              {grp.items.map((item) => {
                const active = tab === item.id;
                const badge = badgeFor(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    title={collapsed ? item.label : undefined}
                    className={`w-full h-10 flex items-center ${
                      collapsed ? "justify-center px-0" : "justify-between px-3"
                    } rounded-xl text-[13px] font-medium transition ${
                      active
                        ? "bg-white/15 text-yellow font-semibold shadow-sm border-l-2 border-yellow"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span className="shrink-0">{item.icon}</span>
                      {!collapsed && (
                        <span className="truncate">{item.label}</span>
                      )}
                    </span>
                    {!collapsed && badge && (
                      <span className="px-2 py-0.5 rounded-full bg-yellow text-maroon text-[10px] font-bold">
                        {badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-white/15 space-y-2">
          <Link
            to="/"
            className="w-full h-10 flex items-center justify-center gap-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition"
          >
            <ExternalLink size={16} />
            {!collapsed && <span>View Public Site</span>}
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full h-10 flex items-center justify-center gap-2 px-3 rounded-xl bg-black/25 hover:bg-black/40 text-yellow text-xs font-semibold transition"
          >
            <LogOut size={16} />
            {!collapsed && <span>Sign Out</span>}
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
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-y-0 left-0 w-[260px] bg-maroon text-white z-50 flex flex-col lg:hidden shadow-lg"
            >
              <div className="h-[70px] px-5 border-b border-white/15 flex items-center justify-between shrink-0">
                <span className="text-xs font-bold tracking-[0.16em] text-yellow">
                  SSC–FORTIS ADMIN
                </span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close Sidebar"
                  className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center"
                >
                  <X size={18} />
                </button>
              </div>
              <nav className="flex-1 px-3 py-4 space-y-4 overflow-y-auto">
                {NAV_GROUPS.map((grp, gIdx) => (
                  <div key={gIdx} className="space-y-1">
                    {grp.group && (
                      <p className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/50">
                        {grp.group}
                      </p>
                    )}
                    {grp.items.map((item) => {
                      const active = tab === item.id;
                      const badge = badgeFor(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setTab(item.id);
                            setSidebarOpen(false);
                          }}
                          className={`w-full h-10 flex items-center justify-between px-3 rounded-xl text-[13px] font-medium transition ${
                            active
                              ? "bg-white/15 text-yellow font-semibold"
                              : "text-white/80 hover:bg-white/10"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            {item.icon}
                            {item.label}
                          </span>
                          {badge && (
                            <span className="px-2 py-0.5 rounded-full bg-yellow text-maroon text-[10px] font-bold">
                              {badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </nav>
              <div className="p-4 border-t border-white/15 space-y-2">
                <Link
                  to="/"
                  className="w-full h-10 flex items-center justify-center gap-2 px-4 rounded-xl bg-white/10 text-white text-xs font-semibold"
                >
                  <ExternalLink size={16} /> View Public Site
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full h-10 flex items-center justify-center gap-2 px-4 rounded-xl bg-black/25 text-yellow text-xs font-semibold"
                >
                  <LogOut size={16} /> Sign Out
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* DYNAMIC FLUID MAIN AREA (expands immediately when sidebar collapses) */}
      <div className="flex-1 flex flex-col w-full min-w-0">
        {/* WHITE HEADER (68-72px) */}
        <header className="h-[70px] w-full bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sticky top-0 z-30 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open Menu"
              className="lg:hidden w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-700 shrink-0"
            >
              <Menu size={20} />
            </button>
            <div className="min-w-0">
              <h1 className="text-[20px] sm:text-[26px] leading-tight font-bold text-slate-900 tracking-tight truncate">
                {PAGE_TITLES[tab] || tab}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {savedToast && (
              <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                <Check size={14} /> {savedToast}
              </span>
            )}

            <div className="relative hidden sm:block w-56 md:w-64">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search records..."
                className="w-full h-10 pl-10 pr-4 rounded-xl bg-slate-50 border border-slate-200 text-[13px] focus:bg-white focus:outline-none focus:border-maroon transition"
              />
            </div>

            <Link
              to="/"
              className="h-10 inline-flex items-center gap-1.5 px-4 rounded-xl bg-maroon hover:bg-crimson text-white text-xs font-semibold transition shrink-0"
            >
              <span className="hidden sm:inline">Public Site</span>
              <ExternalLink size={15} className="text-yellow" />
            </Link>
          </div>
        </header>

        {/* FLUID WORKSPACE BODY (24-32px padding, 100% dynamic width) */}
        <main className="flex-1 w-full min-w-0 p-6 lg:p-8 space-y-6">
          {/* ==================== OVERVIEW ==================== */}
          {tab === "overview" && (
            <div className="space-y-6 w-full min-w-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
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
                  accent="text-maroon"
                />
                <StatCard
                  label="Organizations"
                  value={state.organizations.length}
                  sub={`${metrics.activeOfficersCount} active SSC officers`}
                  accent="text-slate-900"
                />
              </div>

              <div className="grid lg:grid-cols-12 gap-6">
                <div className={`lg:col-span-7 ${ADMIN_CARD} p-6`}>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-base font-bold text-slate-900">
                        Live Content & Operations
                      </h2>
                      <p className="text-xs text-slate-500">
                        Real-time counts synchronized with public website
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-amber-50 border border-yellow/50 text-amber-800 text-xs font-semibold">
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
                            <span className="text-slate-700">{item.label}</span>
                            <span className="text-maroon font-bold">
                              {item.count}
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                            <div
                              className="h-full bg-maroon rounded-full transition-all duration-500"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className={`lg:col-span-5 ${ADMIN_CARD} p-6 flex flex-col justify-between`}>
                  <div>
                    <h2 className="text-base font-bold text-slate-900 mb-1">
                      Platform Module Health
                    </h2>
                    <p className="text-xs text-slate-500 mb-5">
                      Centralized SSC database connections
                    </p>

                    <div className="space-y-2.5">
                      {[
                        { name: "Hero & Featured Spotlight", status: "Active" },
                        { name: "Announcements & SSC News", status: "Active" },
                        { name: "Events & Organizations", status: "Active" },
                        { name: "Projects & Documents", status: "Active" },
                        { name: "Membership & Contact Capture", status: "Active" },
                      ].map((svc, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs"
                        >
                          <span className="font-medium text-slate-700">
                            {svc.name}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold">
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
            <form onSubmit={handleSiteSave} className="grid lg:grid-cols-2 gap-6 w-full min-w-0">
              <div className={`${ADMIN_CARD} p-6 space-y-4`}>
                <h2 className="text-base font-bold text-slate-900">
                  Hero & Identity Content
                </h2>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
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
                    className={ADMIN_INPUT}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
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
                      className={ADMIN_INPUT}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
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
                      className={ADMIN_INPUT}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
                    Official Slogan
                  </label>
                  <input
                    type="text"
                    value={state.siteSettings.slogan || ""}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        siteSettings: {
                          ...prev.siteSettings,
                          slogan: e.target.value,
                        },
                      }))
                    }
                    className={ADMIN_INPUT}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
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
                    className={ADMIN_TEXTAREA}
                  />
                </div>
              </div>

              <div className={`${ADMIN_CARD} p-6 space-y-4 flex flex-col justify-between`}>
                <div className="space-y-4">
                  <h2 className="text-base font-bold text-slate-900">
                    Featured Event Spotlight
                  </h2>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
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
                      className={ADMIN_INPUT}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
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
                        className={ADMIN_INPUT}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
                        Countdown Target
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
                        className={ADMIN_INPUT}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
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
                      className={ADMIN_TEXTAREA}
                    />
                  </div>
                </div>

                <button type="submit" className={`${ADMIN_BTN_PRIMARY} w-full h-11`}>
                  <Save size={18} className="text-yellow" /> Save & Apply to Public Site
                </button>
              </div>
            </form>
          )}

          {/* ==================== ANNOUNCEMENTS ==================== */}
          {tab === "announcements" && (
            <div className="grid lg:grid-cols-12 gap-6 w-full min-w-0">
              <form
                onSubmit={addAnnouncement}
                className={`lg:col-span-4 ${ADMIN_CARD} p-6 space-y-3.5 h-fit`}
              >
                <h2 className="text-base font-bold text-slate-900">
                  Publish Announcement
                </h2>
                <input
                  type="text"
                  placeholder="Title *"
                  value={newAnn.title}
                  onChange={(e) =>
                    setNewAnn({ ...newAnn, title: e.target.value })
                  }
                  required
                  className={ADMIN_INPUT}
                />
                <input
                  type="text"
                  placeholder="Date (e.g. March 25, 2026) *"
                  value={newAnn.date}
                  onChange={(e) =>
                    setNewAnn({ ...newAnn, date: e.target.value })
                  }
                  required
                  className={ADMIN_INPUT}
                />
                <select
                  value={newAnn.category}
                  onChange={(e) =>
                    setNewAnn({ ...newAnn, category: e.target.value })
                  }
                  className={ADMIN_INPUT}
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
                  className={ADMIN_TEXTAREA}
                />
                <button type="submit" className={`${ADMIN_BTN_PRIMARY} w-full`}>
                  <Plus size={18} className="text-yellow" /> Publish
                </button>
              </form>

              <div className="lg:col-span-8 space-y-4">
                {state.announcements.map((a) => (
                  <div key={a.id} className={`${ADMIN_CARD} p-5`}>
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
                            className={ADMIN_INPUT}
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
                            className={ADMIN_INPUT}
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
                          className={ADMIN_TEXTAREA}
                        />
                        <div className="flex gap-2 justify-end">
                          <button
                            type="button"
                            onClick={() => setEditingAnnId(null)}
                            className="h-9 px-3.5 rounded-xl bg-slate-100 text-slate-600 text-xs font-semibold"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => saveEditAnnouncement(a.id)}
                            className="h-9 px-3.5 rounded-xl bg-maroon text-white text-xs font-semibold inline-flex items-center gap-1.5"
                          >
                            <Save size={15} /> Save
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="px-2.5 py-0.5 rounded-lg bg-amber-50 border border-yellow/40 text-amber-800 text-[11px] font-semibold">
                              {a.category}
                            </span>
                            <span className="text-xs text-slate-500">
                              {a.date}
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-slate-900">
                            {a.title}
                          </h3>
                          <p className="text-[14px] text-slate-600 mt-1">
                            {a.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleAnnouncementStatus(a.id)}
                            className={`h-9 px-3 rounded-xl text-xs font-semibold transition ${
                              a.status === "Published"
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-amber-50 text-amber-700"
                            }`}
                          >
                            {a.status}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingAnnId(a.id);
                              setEditAnnDraft({ ...a });
                            }}
                            aria-label="Edit Announcement"
                            className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 hover:bg-maroon hover:text-white flex items-center justify-center transition"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteAnnouncement(a.id)}
                            aria-label="Delete Announcement"
                            className="w-9 h-9 rounded-xl bg-maroon/10 text-maroon hover:bg-maroon hover:text-white flex items-center justify-center transition"
                          >
                            <Trash2 size={16} />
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
            <div className="grid lg:grid-cols-12 gap-6 w-full min-w-0">
              <form
                onSubmit={addEvent}
                className={`lg:col-span-4 ${ADMIN_CARD} p-6 space-y-3.5 h-fit`}
              >
                <h2 className="text-base font-bold text-slate-900">
                  Add SSC Event
                </h2>
                <input
                  type="text"
                  placeholder="Event Title *"
                  value={newEvt.title}
                  onChange={(e) =>
                    setNewEvt({ ...newEvt, title: e.target.value })
                  }
                  required
                  className={ADMIN_INPUT}
                />
                <input
                  type="text"
                  placeholder="Date"
                  value={newEvt.date}
                  onChange={(e) =>
                    setNewEvt({ ...newEvt, date: e.target.value })
                  }
                  className={ADMIN_INPUT}
                />
                <select
                  value={newEvt.status}
                  onChange={(e) =>
                    setNewEvt({ ...newEvt, status: e.target.value })
                  }
                  className={ADMIN_INPUT}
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
                  className={ADMIN_TEXTAREA}
                />
                <button type="submit" className={`${ADMIN_BTN_PRIMARY} w-full`}>
                  <Plus size={18} className="text-yellow" /> Create Event
                </button>
              </form>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
                {state.events.map((ev) => (
                  <div
                    key={ev.id}
                    className={`${ADMIN_CARD} p-5 flex flex-col justify-between gap-4`}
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
                          className={ADMIN_INPUT}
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
                          className={ADMIN_INPUT}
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
                          className={ADMIN_TEXTAREA}
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingEvtId(null)}
                            className="h-9 px-3 rounded-xl bg-slate-100 text-xs font-semibold"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => saveEditEvent(ev.id)}
                            className="h-9 px-3 rounded-xl bg-maroon text-white text-xs font-semibold inline-flex items-center gap-1"
                          >
                            <Save size={15} /> Save
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-xs font-semibold text-maroon">
                              {ev.date}
                            </span>
                            <select
                              value={ev.status}
                              onChange={(e) =>
                                updateEventStatus(ev.id, e.target.value)
                              }
                              className="text-xs font-semibold px-2.5 py-1 rounded-xl bg-slate-50 border border-slate-200"
                            >
                              <option>Upcoming</option>
                              <option>Ongoing</option>
                              <option>Completed</option>
                            </select>
                          </div>
                          <h3 className="text-base font-bold text-slate-900">
                            {ev.title}
                          </h3>
                          <p className="text-[13px] text-slate-600 mt-1.5 leading-relaxed">
                            {ev.description}
                          </p>
                        </div>
                        <div className="flex justify-end gap-3 pt-2 border-t border-slate-100">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingEvtId(ev.id);
                              setEditEvtDraft({ ...ev });
                            }}
                            className="text-xs font-semibold text-slate-700 hover:text-maroon inline-flex items-center gap-1"
                          >
                            <Pencil size={14} /> Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteEvent(ev.id)}
                            className="text-xs font-semibold text-maroon hover:underline inline-flex items-center gap-1"
                          >
                            <Trash2 size={14} /> Remove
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
            <div className="grid lg:grid-cols-12 gap-6 w-full min-w-0">
              <form
                onSubmit={addOfficer}
                className={`lg:col-span-4 ${ADMIN_CARD} p-6 space-y-3.5 h-fit`}
              >
                <h2 className="text-base font-bold text-slate-900">
                  Add Council Member
                </h2>
                <input
                  type="text"
                  placeholder="Full Name *"
                  value={newOfficer.name}
                  onChange={(e) =>
                    setNewOfficer({ ...newOfficer, name: e.target.value })
                  }
                  required
                  className={ADMIN_INPUT}
                />
                <input
                  type="text"
                  placeholder="Position / Role *"
                  value={newOfficer.role}
                  onChange={(e) =>
                    setNewOfficer({ ...newOfficer, role: e.target.value })
                  }
                  required
                  className={ADMIN_INPUT}
                />
                <input
                  type="text"
                  placeholder="Photo Path (e.g. assets/ssc-logo.png)"
                  value={newOfficer.photo}
                  onChange={(e) =>
                    setNewOfficer({ ...newOfficer, photo: e.target.value })
                  }
                  className={ADMIN_INPUT}
                />
                <select
                  value={newOfficer.type}
                  onChange={(e) =>
                    setNewOfficer({ ...newOfficer, type: e.target.value })
                  }
                  className={ADMIN_INPUT}
                >
                  <option>Officer</option>
                  <option>Adviser</option>
                </select>
                <button type="submit" className={`${ADMIN_BTN_PRIMARY} w-full`}>
                  <Plus size={18} className="text-yellow" /> Add Member
                </button>
              </form>

              <div className="lg:col-span-8 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
                  {pagedOfficers.map((o) => (
                    <div key={o.id} className={`${ADMIN_CARD} p-5`}>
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
                            className={ADMIN_INPUT}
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
                            className={ADMIN_INPUT}
                          />
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingOfficerId(null)}
                              className="h-9 px-3 rounded-xl bg-slate-100 text-xs font-semibold"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={() => saveEditOfficer(o.id)}
                              className="h-9 px-3 rounded-xl bg-maroon text-white text-xs font-semibold inline-flex items-center gap-1"
                            >
                              <Save size={15} /> Save
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-bold text-[14px] text-slate-900 truncate">
                              {o.name}
                            </p>
                            <p className="text-xs text-maroon font-semibold truncate">
                              {o.role}
                            </p>
                            <span className="inline-block mt-1.5 text-[10px] font-bold uppercase px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600">
                              {o.type}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => toggleOfficerActive(o.id)}
                              className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold ${
                                o.active
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-slate-100 text-slate-500"
                              }`}
                            >
                              {o.active ? "Active" : "Hidden"}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingOfficerId(o.id);
                                setEditOfficerDraft({ ...o });
                              }}
                              aria-label="Edit Officer"
                              className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 hover:bg-maroon hover:text-white flex items-center justify-center transition"
                            >
                              <Pencil size={15} />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteOfficer(o.id)}
                              aria-label="Remove Officer"
                              className="w-8 h-8 rounded-xl bg-maroon/10 text-maroon hover:bg-maroon hover:text-white flex items-center justify-center transition"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <Pagination
                  totalItems={filteredOfficers.length}
                  pageSize={officerPageSize}
                  currentPage={officerPage}
                  onPageChange={setOfficerPage}
                />
              </div>
            </div>
          )}

          {/* ==================== MEMBERSHIPS ==================== */}
          {tab === "memberships" && (
            <div className="space-y-5 w-full min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {["All", "Pending", "Approved", "Rejected"].map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => {
                        setMemberFilter(f);
                        setMemberPage(1);
                      }}
                      className={`h-10 px-4 rounded-xl text-xs font-semibold transition ${
                        memberFilter === f
                          ? "bg-maroon text-white"
                          : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={exportMembersCSV}
                  disabled={state.memberships.length === 0}
                  className={ADMIN_BTN_PRIMARY}
                >
                  <Download size={16} className="text-yellow" /> Export CSV
                </button>
              </div>

              <div className={`${ADMIN_CARD} p-5 overflow-hidden`}>
                {filteredMembers.length === 0 ? (
                  <div className="p-10 text-center">
                    <BadgeCheck size={36} className="text-slate-300 mx-auto mb-3" />
                    <p className="text-base font-bold text-slate-800">
                      No Membership Submissions Yet
                    </p>
                    <p className="text-[13px] text-slate-500 mt-1">
                      Real student membership uploads from the website will appear here automatically.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-[13px]">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                            <th className="py-3.5 px-4">Student & USN</th>
                            <th className="py-3.5 px-4">Program & Year</th>
                            <th className="py-3.5 px-4">Payment Details</th>
                            <th className="py-3.5 px-4">Date & Proof</th>
                            <th className="py-3.5 px-4">Status</th>
                            <th className="py-3.5 px-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {pagedMembers.map((m) => (
                            <tr key={m.id} className="hover:bg-slate-50/80 transition">
                              <td className="py-3.5 px-4">
                                <p className="font-semibold text-slate-900">
                                  {m.studentName}
                                </p>
                                <p className="text-xs text-slate-500">
                                  USN: {m.studentId}
                                </p>
                                {m.email && (
                                  <p className="text-[11px] text-maroon">
                                    {m.email}
                                  </p>
                                )}
                              </td>
                              <td className="py-3.5 px-4">
                                <p className="font-semibold text-slate-800">
                                  {m.program}
                                </p>
                                <p className="text-xs text-slate-500">
                                  {m.yearLevel || "—"}
                                </p>
                              </td>
                              <td className="py-3.5 px-4 text-slate-600">
                                <p className="font-semibold text-slate-800">
                                  {m.method} • ₱{m.amount}
                                </p>
                                {m.method === "GCash" && m.gcashName && (
                                  <p className="text-xs">
                                    {m.gcashName} ({m.gcashNumber})
                                  </p>
                                )}
                                <p className="font-mono text-xs text-slate-500">
                                  Ref: {m.reference}
                                </p>
                              </td>
                              <td className="py-3.5 px-4 text-xs text-slate-500">
                                <p>{m.paymentDateTime || m.submittedAt}</p>
                                {m.proofName && (
                                  <p className="text-slate-700 font-medium truncate max-w-[140px]">
                                    📎 {m.proofName}
                                  </p>
                                )}
                              </td>
                              <td className="py-3.5 px-4">
                                <StatusBadge status={m.status} />
                              </td>
                              <td className="py-3.5 px-4 text-right">
                                <div className="inline-flex gap-2">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateMembershipStatus(m.id, "Approved")
                                    }
                                    title="Approve"
                                    className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition"
                                  >
                                    <Check size={16} />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateMembershipStatus(m.id, "Rejected")
                                    }
                                    title="Reject"
                                    className="w-9 h-9 rounded-xl bg-maroon/10 text-maroon hover:bg-maroon hover:text-white flex items-center justify-center transition"
                                  >
                                    <Ban size={16} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <Pagination
                      totalItems={filteredMembers.length}
                      pageSize={memberPageSize}
                      currentPage={memberPage}
                      onPageChange={setMemberPage}
                    />
                  </>
                )}
              </div>
            </div>
          )}

          {/* ==================== INQUIRIES ==================== */}
          {tab === "inquiries" && (
            <div className="space-y-5 w-full min-w-0">
              <div className="flex gap-2">
                {["All", "Open", "Resolved"].map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setInquiryFilter(f)}
                    className={`h-10 px-4 rounded-xl text-xs font-semibold transition ${
                      inquiryFilter === f
                        ? "bg-maroon text-white"
                        : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              {filteredInquiries.length === 0 ? (
                <div className={`${ADMIN_CARD} p-12 text-center`}>
                  <Inbox size={36} className="text-slate-300 mx-auto mb-3" />
                  <p className="text-base font-bold text-slate-800">
                    No Student Inquiries Yet
                  </p>
                  <p className="text-[13px] text-slate-500 mt-1">
                    Messages submitted through the website Contact form will appear here.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredInquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className={`${ADMIN_CARD} p-6 flex flex-col md:flex-row md:items-center justify-between gap-4`}
                    >
                      <div>
                        <div className="flex items-center gap-2.5 mb-1.5">
                          <span
                            className={`px-2.5 py-0.5 rounded-lg text-[11px] font-semibold ${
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
                        <h3 className="text-base font-bold text-slate-900">
                          {inq.subject}
                        </h3>
                        <p className="text-[14px] text-slate-600 mt-1">
                          {inq.message}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={`mailto:${inq.email}?subject=Re: ${encodeURIComponent(
                            inq.subject
                          )}`}
                          className={ADMIN_BTN_PRIMARY}
                        >
                          <Mail size={15} className="text-yellow" /> Reply
                        </a>
                        <button
                          type="button"
                          onClick={() => toggleInquiryStatus(inq.id)}
                          className="h-10 px-4 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 text-xs font-semibold transition"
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

          {/* ==================== MODULES ==================== */}
          {tab === "organizations" && (
            <OrganizationsModule state={state} commitState={commitState} />
          )}
          {tab === "projects" && (
            <ProjectsModule state={state} commitState={commitState} />
          )}
          {tab === "documents" && (
            <DocumentsModule state={state} commitState={commitState} />
          )}
          {tab === "gallery" && (
            <GalleryModule state={state} commitState={commitState} />
          )}
          {tab === "proposals" && (
            <ProposalsModule state={state} commitState={commitState} />
          )}
          {tab === "finance" && (
            <FinanceModule state={state} commitState={commitState} />
          )}
          {tab === "rbac" && (
            <RbacAndLogsModule state={state} commitState={commitState} mode="rbac" />
          )}
          {tab === "audit" && (
            <RbacAndLogsModule state={state} commitState={commitState} mode="audit" />
          )}

          {/* ==================== SETTINGS ==================== */}
          {tab === "settings" && (
            <div className="grid md:grid-cols-2 gap-6 w-full min-w-0">
              <div className={`${ADMIN_CARD} p-6 space-y-4`}>
                <h2 className="text-base font-bold text-slate-900">
                  Data Backup & Export
                </h2>
                <p className="text-[14px] text-slate-600">
                  Download a complete JSON snapshot of your live site settings, announcements, events, officers, and submissions.
                </p>
                <button
                  type="button"
                  onClick={exportJSONBackup}
                  className={ADMIN_BTN_PRIMARY}
                >
                  <Download size={16} className="text-yellow" /> Download JSON Backup
                </button>
              </div>

              <div className={`${ADMIN_CARD} p-6 space-y-4`}>
                <h2 className="text-base font-bold text-maroon">
                  Restore Workspace Defaults
                </h2>
                <p className="text-[14px] text-slate-600">
                  Restore all site content back to the original SSC–FORTIS defaults and clear local submissions.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="h-10 px-5 rounded-xl bg-maroon/10 text-maroon hover:bg-maroon hover:text-white text-xs font-semibold inline-flex items-center gap-2 transition"
                >
                  <RotateCcw size={16} /> Reset to Defaults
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
    <div className={`${ADMIN_CARD} p-5`}>
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        {label}
      </p>
      <p className={`text-2xl sm:text-[26px] font-bold mt-2 ${accent}`}>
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
      ? "bg-maroon/10 text-maroon border-maroon/20"
      : "bg-amber-50 text-amber-700 border-amber-200";
  return (
    <span
      className={`inline-block px-2.5 py-0.5 rounded-lg text-[11px] font-semibold border ${styles}`}
    >
      {status}
    </span>
  );
}
