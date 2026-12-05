import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  UserPlus,
  CheckCircle2,
  Eye,
  EyeOff,
  Copy,
  Check,
  Shield,
  Trash2,
} from "lucide-react";
import { RBAC_ROLES } from "../../utils/adminStore";

/* ============================================================
   SHARED DESIGN TOKENS (ENFORCED SPECS)
   - Card radius: 12-16px (rounded-2xl / rounded-xl)
   - Button height: 38-42px (h-10 = 40px)
   - Input height: 40-44px (h-11 = 44px)
   - Icons: Lucide 18-20px
============================================================ */

export const ADMIN_CARD =
  "bg-white border border-slate-200/90 rounded-2xl shadow-sm";
export const ADMIN_INPUT =
  "w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-[14px] text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-maroon transition";
export const ADMIN_TEXTAREA =
  "w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[14px] text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-maroon transition";
export const ADMIN_BTN_PRIMARY =
  "h-10 px-4 rounded-xl bg-maroon hover:bg-crimson text-white font-semibold text-[13px] inline-flex items-center justify-center gap-2 transition disabled:opacity-40 shrink-0";
export const ADMIN_BTN_SECONDARY =
  "h-10 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-[13px] inline-flex items-center justify-center gap-2 transition disabled:opacity-40 shrink-0";

/* ============================================================
   MODAL (Standard: 560-680px | Large: 760-900px)
============================================================ */

export function AdminModal({
  isOpen,
  onClose,
  title,
  subtitle,
  size = "standard",
  children,
}) {
  const maxWidth =
    size === "large" ? "max-w-[840px]" : "max-w-[620px]";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full ${maxWidth} max-h-[90vh] bg-white border border-slate-200 rounded-2xl shadow-lg flex flex-col overflow-hidden`}
          >
            <div className="bg-maroon text-white px-6 py-4 flex items-center justify-between gap-4 border-b border-yellow/25 shrink-0">
              <div className="min-w-0">
                {subtitle && (
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-yellow truncate">
                    {subtitle}
                  </p>
                )}
                <h3 className="text-lg font-bold text-white truncate">
                  {title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ============================================================
   AUTOMATICALLY RESPONSIVE PAGINATION
============================================================ */

export function Pagination({
  totalItems,
  pageSize = 6,
  currentPage,
  onPageChange,
}) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  if (totalItems <= pageSize) return null;

  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(totalItems, currentPage * pageSize);

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      (i >= currentPage - 1 && i <= currentPage + 1)
    ) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-200/80 text-[13px]">
      <span className="text-slate-500">
        Showing <b className="text-slate-800">{start}</b>–
        <b className="text-slate-800">{end}</b> of{" "}
        <b className="text-slate-800">{totalItems}</b> records
      </span>

      <div className="flex items-center gap-1.5 flex-wrap justify-center">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="h-9 px-3 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 inline-flex items-center gap-1 font-medium transition"
        >
          <ChevronLeft size={16} />
          <span className="hidden sm:inline">Prev</span>
        </button>

        {pages.map((p, idx) =>
          p === "..." ? (
            <span key={`dots-${idx}`} className="px-2 text-slate-400">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              className={`h-9 min-w-[36px] px-2.5 rounded-xl font-semibold transition ${
                currentPage === p
                  ? "bg-maroon text-white"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {p}
            </button>
          )
        )}

        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="h-9 px-3 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 inline-flex items-center gap-1 font-medium transition"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   USER MANAGEMENT & CREDENTIAL CONFIRMATION FLOW
============================================================ */

function generateTempPassword() {
  const chars =
    "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$";
  let result = "";
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    const arr = new Uint32Array(12);
    window.crypto.getRandomValues(arr);
    for (let i = 0; i < 12; i++) {
      result += chars[arr[i] % chars.length];
    }
  } else {
    for (let i = 0; i < 12; i++) {
      result += chars[Math.floor(Math.random() * chars.length)];
    }
  }
  return result;
}

export function UserManagementModule({ state, commitState }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [createdAccount, setCreatedAccount] = useState(null);
  const [showTempPass, setShowTempPass] = useState(false);
  const [copied, setCopied] = useState(false);
  const [roleFilter, setRoleFilter] = useState("All");
  const [page, setPage] = useState(1);

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "org_president",
    organization: "Supreme Student Council",
  });

  const users = useMemo(() => state.users || [], [state.users]);

  const filteredUsers = useMemo(() => {
    return users.filter(
      (u) => roleFilter === "All" || u.role === roleFilter
    );
  }, [users, roleFilter]);

  const pageSize = 6;
  const pagedUsers = filteredUsers.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const openCreateModal = () => {
    setCreatedAccount(null);
    setShowTempPass(false);
    setCopied(false);
    setForm({
      name: "",
      email: "",
      role: "org_president",
      organization: "Supreme Student Council",
    });
    setModalOpen(true);
  };

  const handleCreateUser = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;

    const tempPassword = generateTempPassword();
    const roleObj = RBAC_ROLES.find((r) => r.id === form.role);

    commitState(
      (prev) => ({
        ...prev,
        users: [
          ...(prev.users || []),
          {
            id: `usr-${Date.now()}`,
            name: form.name.trim(),
            email: form.email.trim(),
            role: form.role,
            organization: form.organization,
            status: "Active",
          },
        ],
      }),
      `Created account for ${form.email.trim()} (${roleObj?.label || form.role})`,
      "User Management"
    );

    setCreatedAccount({
      name: form.name.trim(),
      email: form.email.trim(),
      roleLabel: roleObj?.label || form.role,
      organization: form.organization,
      tempPassword,
    });
  };

  const copyPassword = async () => {
    if (!createdAccount?.tempPassword) return;
    try {
      await navigator.clipboard.writeText(createdAccount.tempPassword);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const toggleUserStatus = (id) => {
    commitState(
      (prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.id === id
            ? { ...u, status: u.status === "Active" ? "Suspended" : "Active" }
            : u
        ),
      }),
      "Updated user account status",
      "User Management"
    );
  };

  const deleteUser = (id) => {
    commitState(
      (prev) => ({
        ...prev,
        users: prev.users.filter((u) => u.id !== id),
      }),
      "Removed user account",
      "User Management"
    );
  };

  return (
    <div className="space-y-6 w-full min-w-0">
      {/* TOP ACTION BAR */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <select
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value);
              setPage(1);
            }}
            className="h-10 px-3.5 rounded-xl bg-white border border-slate-200 text-[13px] font-medium text-slate-700 focus:outline-none focus:border-maroon"
          >
            <option value="All">All Roles ({users.length})</option>
            {RBAC_ROLES.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
        </div>

        <button type="button" onClick={openCreateModal} className={ADMIN_BTN_PRIMARY}>
          <UserPlus size={18} className="text-yellow" />
          <span>Create User Account</span>
        </button>
      </div>

      {/* USERS TABLE */}
      <div className={`${ADMIN_CARD} p-5 overflow-hidden`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-4">Full Name</th>
                <th className="py-3.5 px-4">Email Address</th>
                <th className="py-3.5 px-4">Assigned Role</th>
                <th className="py-3.5 px-4">Organization</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pagedUsers.map((u) => {
                const roleLabel =
                  RBAC_ROLES.find((r) => r.id === u.role)?.label || u.role;
                return (
                  <tr key={u.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3.5 px-4 font-semibold text-slate-900">
                      {u.name}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">{u.email}</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-lg bg-amber-50 border border-yellow/40 text-amber-800 text-[11px] font-semibold">
                        {roleLabel}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">
                      {u.organization}
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => toggleUserStatus(u.id)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold ${
                          u.status === "Active"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {u.status}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => deleteUser(u.id)}
                        disabled={u.role === "super_admin"}
                        aria-label="Remove user"
                        className="w-8 h-8 rounded-xl bg-maroon/10 text-maroon hover:bg-maroon hover:text-white inline-flex items-center justify-center transition disabled:opacity-30"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <Pagination
          totalItems={filteredUsers.length}
          pageSize={pageSize}
          currentPage={page}
          onPageChange={setPage}
        />
      </div>

      {/* RBAC MATRIX */}
      <div className={`${ADMIN_CARD} p-6 space-y-4`}>
        <div className="flex items-center gap-2">
          <Shield size={19} className="text-maroon" />
          <h3 className="text-base font-bold text-slate-900">
            Role-Based Access Control (RBAC) Matrix
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3">
          {RBAC_ROLES.map((r) => (
            <div
              key={r.id}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200/80"
            >
              <p className="font-bold text-[14px] text-slate-900">{r.label}</p>
              <p className="text-xs text-slate-600 mt-0.5">{r.description}</p>
              <p className="text-[11px] font-semibold uppercase text-maroon mt-2">
                Access: {r.permissions.join(", ")}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* USER CREATION & CREDENTIAL CONFIRMATION MODAL */}
      <AdminModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={
          createdAccount
            ? "Account Credentials Issued"
            : "Create SSC / Organization Account"
        }
        subtitle="Role-Based Access Control"
        size="standard"
      >
        {createdAccount ? (
          <div className="space-y-5">
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center gap-3">
              <CheckCircle2 size={22} className="text-emerald-600 shrink-0" />
              <div>
                <p className="font-bold text-emerald-900 text-[15px]">
                  User account created successfully
                </p>
                <p className="text-xs text-emerald-700">
                  Share these credentials securely with the assigned officer.
                </p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-maroon">
                Account Information
              </h4>

              <div className="grid sm:grid-cols-2 gap-3 text-[13px]">
                <div className="bg-white border border-slate-200/80 rounded-xl p-3">
                  <p className="text-[11px] font-semibold text-slate-500">
                    Full name
                  </p>
                  <p className="font-bold text-slate-900 mt-0.5">
                    {createdAccount.name}
                  </p>
                </div>
                <div className="bg-white border border-slate-200/80 rounded-xl p-3">
                  <p className="text-[11px] font-semibold text-slate-500">
                    Email address
                  </p>
                  <p className="font-bold text-slate-900 mt-0.5 break-all">
                    {createdAccount.email}
                  </p>
                </div>
                <div className="bg-white border border-slate-200/80 rounded-xl p-3">
                  <p className="text-[11px] font-semibold text-slate-500">
                    Assigned role
                  </p>
                  <p className="font-bold text-maroon mt-0.5">
                    {createdAccount.roleLabel}
                  </p>
                </div>
                <div className="bg-white border border-slate-200/80 rounded-xl p-3">
                  <p className="text-[11px] font-semibold text-slate-500">
                    Organization
                  </p>
                  <p className="font-bold text-slate-900 mt-0.5">
                    {createdAccount.organization}
                  </p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-3.5">
                <p className="text-[11px] font-semibold text-slate-500 mb-1.5">
                  Temporary password
                </p>
                <div className="flex items-center justify-between gap-2">
                  <code className="font-mono text-[14px] font-bold text-slate-900 tracking-wider">
                    {showTempPass
                      ? createdAccount.tempPassword
                      : "••••••••••••"}
                  </code>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setShowTempPass((s) => !s)}
                      aria-label={showTempPass ? "Hide password" : "Show password"}
                      className="h-8 px-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center gap-1 transition"
                    >
                      {showTempPass ? <EyeOff size={15} /> : <Eye size={15} />}
                      <span>{showTempPass ? "Hide" : "Reveal"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={copyPassword}
                      className="h-8 px-2.5 rounded-lg bg-maroon hover:bg-crimson text-white text-xs font-semibold inline-flex items-center gap-1 transition"
                    >
                      {copied ? <Check size={15} /> : <Copy size={15} />}
                      <span>{copied ? "Copied" : "Copy"}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={openCreateModal}
                className={ADMIN_BTN_SECONDARY}
              >
                Create Another
              </button>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className={ADMIN_BTN_PRIMARY}
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleCreateUser} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                placeholder="e.g. Juan Dela Cruz"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className={ADMIN_INPUT}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                placeholder="e.g. juan@ama.edu.ph"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                className={ADMIN_INPUT}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Assigned Role *
                </label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className={ADMIN_INPUT}
                >
                  {RBAC_ROLES.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Organization
                </label>
                <select
                  value={form.organization}
                  onChange={(e) =>
                    setForm({ ...form, organization: e.target.value })
                  }
                  className={ADMIN_INPUT}
                >
                  <option>Supreme Student Council</option>
                  {state.organizations.map((o) => (
                    <option key={o.id}>{o.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className={ADMIN_BTN_SECONDARY}
              >
                Cancel
              </button>
              <button type="submit" className={ADMIN_BTN_PRIMARY}>
                <UserPlus size={18} className="text-yellow" />
                <span>Create Account & Issue Password</span>
              </button>
            </div>
          </form>
        )}
      </AdminModal>
    </div>
  );
}
