import { useState } from "react";
import {
  FaPlus,
  FaTrash,
  FaEdit,
  FaSave,
  FaCheck,
  FaBan,
  FaFilePdf,
  FaBuilding,
  FaProjectDiagram,
  FaWallet,
  FaClipboardCheck,
  FaShieldAlt,
  FaHistory,
  FaImages,
} from "react-icons/fa";
import { RBAC_ROLES } from "../../utils/adminStore";

/* ============================================================
   ORGANIZATION MANAGEMENT MODULE
============================================================ */
export function OrganizationsModule({ state, commitState }) {
  const [form, setForm] = useState({
    name: "",
    acronym: "",
    category: "Academic",
    adviser: "",
    president: "",
    logo: "assets/ssc-logo.png",
    description: "",
  });
  const [editId, setEditId] = useState(null);
  const [draft, setDraft] = useState({});

  const addOrg = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    commitState(
      (prev) => ({
        ...prev,
        organizations: [
          ...prev.organizations,
          { id: `org-${Date.now()}`, ...form, status: "Active" },
        ],
      }),
      `Added organization ${form.acronym || form.name}`,
      "Organizations"
    );
    setForm({
      name: "",
      acronym: "",
      category: "Academic",
      adviser: "",
      president: "",
      logo: "assets/ssc-logo.png",
      description: "",
    });
  };

  const saveEdit = (id) => {
    commitState(
      (prev) => ({
        ...prev,
        organizations: prev.organizations.map((o) =>
          o.id === id ? { ...o, ...draft } : o
        ),
      }),
      `Updated organization ${draft.name}`,
      "Organizations"
    );
    setEditId(null);
  };

  const setStatus = (id, status) => {
    commitState(
      (prev) => ({
        ...prev,
        organizations: prev.organizations.map((o) =>
          o.id === id ? { ...o, status } : o
        ),
      }),
      `Changed organization status to ${status}`,
      "Organizations"
    );
  };

  const removeOrg = (id) => {
    commitState(
      (prev) => ({
        ...prev,
        organizations: prev.organizations.filter((o) => o.id !== id),
      }),
      "Removed organization",
      "Organizations"
    );
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6">
      <form
        onSubmit={addOrg}
        className="lg:col-span-4 bg-white border border-navy/10 rounded-3xl p-6 shadow-card space-y-3 h-fit"
      >
        <h2 className="font-display text-lg font-bold text-navy flex items-center gap-2">
          <FaBuilding className="text-crimson" /> Register Organization
        </h2>
        <input
          type="text"
          placeholder="Organization Name *"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
        />
        <div className="grid grid-cols-2 gap-2.5">
          <input
            type="text"
            placeholder="Acronym *"
            value={form.acronym}
            onChange={(e) => setForm({ ...form, acronym: e.target.value })}
            required
            className="px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
          >
            <option>Academic</option>
            <option>Technology</option>
            <option>Socio-Civic</option>
            <option>Arts & Culture</option>
          </select>
        </div>
        <input
          type="text"
          placeholder="Adviser Name"
          value={form.adviser}
          onChange={(e) => setForm({ ...form, adviser: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
        />
        <input
          type="text"
          placeholder="President Name"
          value={form.president}
          onChange={(e) => setForm({ ...form, president: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
        />
        <textarea
          rows="2"
          placeholder="Organization description..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
        />
        <button
          type="submit"
          className="w-full bg-crimson hover:bg-navy text-yellow font-bold py-3 rounded-full text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
        >
          <FaPlus /> Add Organization
        </button>
      </form>

      <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
        {state.organizations.map((org) => (
          <div
            key={org.id}
            className="bg-white border border-navy/10 rounded-3xl p-5 shadow-card flex flex-col justify-between gap-3"
          >
            {editId === org.id ? (
              <div className="space-y-2.5">
                <input
                  type="text"
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-ivory border border-navy/15 text-sm font-bold"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={draft.adviser}
                    onChange={(e) => setDraft({ ...draft, adviser: e.target.value })}
                    placeholder="Adviser"
                    className="px-3 py-2 rounded-xl bg-ivory border border-navy/15 text-xs"
                  />
                  <input
                    type="text"
                    value={draft.president}
                    onChange={(e) => setDraft({ ...draft, president: e.target.value })}
                    placeholder="President"
                    className="px-3 py-2 rounded-xl bg-ivory border border-navy/15 text-xs"
                  />
                </div>
                <textarea
                  rows="2"
                  value={draft.description}
                  onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-ivory border border-navy/15 text-xs"
                />
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setEditId(null)}
                    className="px-3 py-1.5 rounded-full bg-slate-100 text-xs font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => saveEdit(org.id)}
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
                    <span className="px-2.5 py-0.5 rounded-full bg-navy/10 text-navy text-[10px] font-bold uppercase">
                      {org.acronym} • {org.category}
                    </span>
                    <select
                      value={org.status}
                      onChange={(e) => setStatus(org.id, e.target.value)}
                      className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-ivory border border-navy/10"
                    >
                      <option>Active</option>
                      <option>Pending</option>
                      <option>Inactive</option>
                      <option>Suspended</option>
                    </select>
                  </div>
                  <h3 className="font-display text-lg font-bold text-navy">
                    {org.name}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">{org.description}</p>
                  <p className="text-[11px] text-slate-500 mt-2">
                    Adviser: <b>{org.adviser}</b> • Pres: <b>{org.president}</b>
                  </p>
                </div>
                <div className="flex justify-end gap-3 pt-2 border-t border-navy/10">
                  <button
                    onClick={() => {
                      setEditId(org.id);
                      setDraft({ ...org });
                    }}
                    className="text-xs font-semibold text-navy hover:underline flex items-center gap-1"
                  >
                    <FaEdit className="text-[10px]" /> Edit
                  </button>
                  <button
                    onClick={() => removeOrg(org.id)}
                    className="text-xs font-semibold text-crimson hover:underline flex items-center gap-1"
                  >
                    <FaTrash className="text-[10px]" /> Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   PROJECTS & PROGRAMS MODULE
============================================================ */
export function ProjectsModule({ state, commitState }) {
  const [form, setForm] = useState({
    title: "",
    committee: "",
    schedule: "AY 2025–2026",
    budget: 0,
    progress: 0,
    objectives: "",
  });

  const addProject = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    commitState(
      (prev) => ({
        ...prev,
        projects: [
          {
            id: `prj-${Date.now()}`,
            ...form,
            budget: Number(form.budget) || 0,
            progress: Number(form.progress) || 0,
            status: "In Progress",
          },
          ...prev.projects,
        ],
      }),
      `Created project ${form.title}`,
      "Projects"
    );
    setForm({
      title: "",
      committee: "",
      schedule: "AY 2025–2026",
      budget: 0,
      progress: 0,
      objectives: "",
    });
  };

  const updateProgress = (id, progress) => {
    commitState(
      (prev) => ({
        ...prev,
        projects: prev.projects.map((p) =>
          p.id === id
            ? {
                ...p,
                progress: Number(progress),
                status: Number(progress) >= 100 ? "Completed" : "In Progress",
              }
            : p
        ),
      }),
      "Updated project progress",
      "Projects"
    );
  };

  const deleteProject = (id) => {
    commitState(
      (prev) => ({
        ...prev,
        projects: prev.projects.filter((p) => p.id !== id),
      }),
      "Removed project",
      "Projects"
    );
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6">
      <form
        onSubmit={addProject}
        className="lg:col-span-4 bg-white border border-navy/10 rounded-3xl p-6 shadow-card space-y-3 h-fit"
      >
        <h2 className="font-display text-lg font-bold text-navy flex items-center gap-2">
          <FaProjectDiagram className="text-crimson" /> New Project / Program
        </h2>
        <input
          type="text"
          placeholder="Project Title *"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
        />
        <input
          type="text"
          placeholder="Assigned Committee"
          value={form.committee}
          onChange={(e) => setForm({ ...form, committee: e.target.value })}
          required
          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
        />
        <div className="grid grid-cols-2 gap-2.5">
          <input
            type="number"
            placeholder="Budget (₱)"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
          />
          <input
            type="number"
            min="0"
            max="100"
            placeholder="Progress %"
            value={form.progress}
            onChange={(e) => setForm({ ...form, progress: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
          />
        </div>
        <textarea
          rows="3"
          placeholder="Objectives & expected outcomes..."
          value={form.objectives}
          onChange={(e) => setForm({ ...form, objectives: e.target.value })}
          required
          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
        />
        <button
          type="submit"
          className="w-full bg-crimson hover:bg-navy text-yellow font-bold py-3 rounded-full text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
        >
          <FaPlus /> Create Project
        </button>
      </form>

      <div className="lg:col-span-8 space-y-4">
        {state.projects.map((p) => (
          <div
            key={p.id}
            className="bg-white border border-navy/10 rounded-3xl p-6 shadow-card space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold uppercase text-crimson">
                  {p.committee} • Budget: ₱{Number(p.budget || 0).toLocaleString()}
                </span>
                <h3 className="font-display text-lg font-bold text-navy">
                  {p.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-navy/10 text-navy text-xs font-bold">
                  {p.status} ({p.progress}%)
                </span>
                <button
                  onClick={() => deleteProject(p.id)}
                  className="w-8 h-8 rounded-full bg-crimson/10 text-crimson hover:bg-crimson hover:text-white flex items-center justify-center transition"
                >
                  <FaTrash className="text-xs" />
                </button>
              </div>
            </div>
            <p className="text-xs text-slate-600">{p.objectives}</p>
            <input
              type="range"
              min="0"
              max="100"
              value={p.progress}
              onChange={(e) => updateProgress(p.id, e.target.value)}
              className="w-full accent-crimson"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   DOCUMENTS REPOSITORY MODULE
============================================================ */
export function DocumentsModule({ state, commitState }) {
  const [form, setForm] = useState({
    title: "",
    category: "Memorandum",
    fileUrl: "",
    visibility: "Public",
  });

  const addDoc = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    commitState(
      (prev) => ({
        ...prev,
        documents: [
          {
            id: `doc-${Date.now()}`,
            ...form,
            updatedAt: new Date().toISOString().slice(0, 10),
          },
          ...prev.documents,
        ],
      }),
      `Added document ${form.title}`,
      "Documents"
    );
    setForm({
      title: "",
      category: "Memorandum",
      fileUrl: "",
      visibility: "Public",
    });
  };

  const deleteDoc = (id) => {
    commitState(
      (prev) => ({
        ...prev,
        documents: prev.documents.filter((d) => d.id !== id),
      }),
      "Removed document",
      "Documents"
    );
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6">
      <form
        onSubmit={addDoc}
        className="lg:col-span-4 bg-white border border-navy/10 rounded-3xl p-6 shadow-card space-y-3 h-fit"
      >
        <h2 className="font-display text-lg font-bold text-navy flex items-center gap-2">
          <FaFilePdf className="text-crimson" /> Add Official Document
        </h2>
        <input
          type="text"
          placeholder="Document Title *"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
        />
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
        >
          <option>Constitution & By-Laws</option>
          <option>Memorandum</option>
          <option>Resolution</option>
          <option>Meeting Minutes</option>
          <option>Financial Report</option>
          <option>Accomplishment Report</option>
        </select>
        <input
          type="text"
          placeholder="File Path / URL (e.g. assets/Handbook.pdf) *"
          value={form.fileUrl}
          onChange={(e) => setForm({ ...form, fileUrl: e.target.value })}
          required
          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
        />
        <select
          value={form.visibility}
          onChange={(e) => setForm({ ...form, visibility: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
        >
          <option>Public</option>
          <option>Private</option>
        </select>
        <button
          type="submit"
          className="w-full bg-crimson hover:bg-navy text-yellow font-bold py-3 rounded-full text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
        >
          <FaPlus /> Publish Document
        </button>
      </form>

      <div className="lg:col-span-8 space-y-3">
        {state.documents.map((d) => (
          <div
            key={d.id}
            className="bg-white border border-navy/10 rounded-2xl p-5 shadow-card flex items-center justify-between gap-4"
          >
            <div>
              <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-navy/10 text-navy">
                {d.category} • {d.visibility}
              </span>
              <h3 className="font-bold text-sm text-navy mt-1.5">{d.title}</h3>
              <p className="text-xs text-slate-500">
                {d.fileUrl} • Updated {d.updatedAt}
              </p>
            </div>
            <button
              onClick={() => deleteDoc(d.id)}
              className="w-8 h-8 rounded-full bg-crimson/10 text-crimson hover:bg-crimson hover:text-white flex items-center justify-center transition"
            >
              <FaTrash className="text-xs" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   GALLERY MANAGEMENT MODULE
============================================================ */
export function GalleryModule({ state, commitState }) {
  const [form, setForm] = useState({ src: "", caption: "", album: "Campus Life" });

  const addItem = (e) => {
    e.preventDefault();
    if (!form.src.trim()) return;
    commitState(
      (prev) => ({
        ...prev,
        gallery: [
          { id: `gal-${Date.now()}`, ...form, visible: true },
          ...prev.gallery,
        ],
      }),
      "Added gallery media",
      "Gallery"
    );
    setForm({ src: "", caption: "", album: "Campus Life" });
  };

  const toggleVis = (id) => {
    commitState(
      (prev) => ({
        ...prev,
        gallery: prev.gallery.map((g) =>
          g.id === id ? { ...g, visible: !g.visible } : g
        ),
      }),
      "Updated gallery visibility",
      "Gallery"
    );
  };

  const remove = (id) => {
    commitState(
      (prev) => ({
        ...prev,
        gallery: prev.gallery.filter((g) => g.id !== id),
      }),
      "Removed gallery item",
      "Gallery"
    );
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6">
      <form
        onSubmit={addItem}
        className="lg:col-span-4 bg-white border border-navy/10 rounded-3xl p-6 shadow-card space-y-3 h-fit"
      >
        <h2 className="font-display text-lg font-bold text-navy flex items-center gap-2">
          <FaImages className="text-crimson" /> Add Gallery Photo
        </h2>
        <input
          type="text"
          placeholder="Image URL or Path (e.g. gallery/1.jpg) *"
          value={form.src}
          onChange={(e) => setForm({ ...form, src: e.target.value })}
          required
          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
        />
        <input
          type="text"
          placeholder="Caption"
          value={form.caption}
          onChange={(e) => setForm({ ...form, caption: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
        />
        <button
          type="submit"
          className="w-full bg-crimson hover:bg-navy text-yellow font-bold py-3 rounded-full text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
        >
          <FaPlus /> Add Photo
        </button>
      </form>

      <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
        {state.gallery.map((g) => (
          <div
            key={g.id}
            className="bg-white border border-navy/10 rounded-2xl overflow-hidden shadow-card"
          >
            <img src={g.src} alt={g.caption} className="w-full h-40 object-cover" />
            <div className="p-4 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-bold text-navy truncate">{g.caption}</p>
                <p className="text-[11px] text-slate-500">{g.album}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => toggleVis(g.id)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                    g.visible
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {g.visible ? "Visible" : "Hidden"}
                </button>
                <button
                  onClick={() => remove(g.id)}
                  className="w-7 h-7 rounded-full bg-crimson/10 text-crimson flex items-center justify-center"
                >
                  <FaTrash className="text-[10px]" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   PROPOSALS & APPROVAL CENTER MODULE
============================================================ */
export function ProposalsModule({ state, commitState }) {
  const [form, setForm] = useState({
    title: "",
    organization: "Supreme Student Council",
    proposedDate: "",
    budget: "",
    summary: "",
  });

  const submitProposal = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    commitState(
      (prev) => ({
        ...prev,
        proposals: [
          {
            id: `PROP-${Date.now().toString().slice(-5)}`,
            ...form,
            status: "Pending",
            submittedAt: new Date().toISOString().slice(0, 10),
          },
          ...(prev.proposals || []),
        ],
      }),
      `Submitted proposal ${form.title}`,
      "Approvals"
    );
    setForm({
      title: "",
      organization: "Supreme Student Council",
      proposedDate: "",
      budget: "",
      summary: "",
    });
  };

  const setProposalStatus = (id, status) => {
    commitState(
      (prev) => ({
        ...prev,
        proposals: prev.proposals.map((p) =>
          p.id === id ? { ...p, status } : p
        ),
      }),
      `Proposal marked ${status}`,
      "Approvals"
    );
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6">
      <form
        onSubmit={submitProposal}
        className="lg:col-span-4 bg-white border border-navy/10 rounded-3xl p-6 shadow-card space-y-3 h-fit"
      >
        <h2 className="font-display text-lg font-bold text-navy flex items-center gap-2">
          <FaClipboardCheck className="text-crimson" /> Submit Activity Proposal
        </h2>
        <input
          type="text"
          placeholder="Activity Title *"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
        />
        <select
          value={form.organization}
          onChange={(e) => setForm({ ...form, organization: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
        >
          <option>Supreme Student Council</option>
          {state.organizations.map((o) => (
            <option key={o.id}>{o.name}</option>
          ))}
        </select>
        <input
          type="date"
          value={form.proposedDate}
          onChange={(e) => setForm({ ...form, proposedDate: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
        />
        <input
          type="number"
          placeholder="Estimated Budget (₱)"
          value={form.budget}
          onChange={(e) => setForm({ ...form, budget: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
        />
        <textarea
          rows="3"
          placeholder="Proposal summary..."
          value={form.summary}
          onChange={(e) => setForm({ ...form, summary: e.target.value })}
          required
          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
        />
        <button
          type="submit"
          className="w-full bg-crimson hover:bg-navy text-yellow font-bold py-3 rounded-full text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
        >
          <FaPlus /> Submit Proposal
        </button>
      </form>

      <div className="lg:col-span-8 space-y-4">
        {(state.proposals || []).length === 0 ? (
          <div className="bg-white border border-navy/10 rounded-3xl p-10 text-center shadow-card">
            <p className="font-display text-lg font-bold text-navy">
              No Activity Proposals Yet
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Submit a proposal using the form to track reviews and approvals.
            </p>
          </div>
        ) : (
          state.proposals.map((p) => (
            <div
              key={p.id}
              className="bg-white border border-navy/10 rounded-3xl p-6 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <span className="text-[11px] font-bold uppercase text-crimson">
                  {p.organization} • {p.proposedDate || "TBD"} • ₱
                  {Number(p.budget || 0).toLocaleString()}
                </span>
                <h3 className="font-display text-lg font-bold text-navy">
                  {p.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1">{p.summary}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="px-3 py-1 rounded-full bg-ivory border border-navy/10 text-xs font-bold">
                  {p.status}
                </span>
                <button
                  onClick={() => setProposalStatus(p.id, "Approved")}
                  className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition"
                >
                  <FaCheck className="text-xs" />
                </button>
                <button
                  onClick={() => setProposalStatus(p.id, "Rejected")}
                  className="w-8 h-8 rounded-full bg-crimson/10 text-crimson hover:bg-crimson hover:text-white flex items-center justify-center transition"
                >
                  <FaBan className="text-xs" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ============================================================
   FINANCE MODULE (BUDGETS, COLLECTIONS, EXPENSES)
============================================================ */
export function FinanceModule({ state, commitState }) {
  const [form, setForm] = useState({
    type: "Expense",
    title: "",
    amount: "",
    category: "Event Operations",
  });

  const addRecord = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.amount) return;
    commitState(
      (prev) => ({
        ...prev,
        financeRecords: [
          {
            id: `FIN-${Date.now().toString().slice(-5)}`,
            ...form,
            amount: Number(form.amount),
            date: new Date().toISOString().slice(0, 10),
          },
          ...(prev.financeRecords || []),
        ],
      }),
      `Recorded ${form.type}: ₱${form.amount}`,
      "Finance"
    );
    setForm({ type: "Expense", title: "", amount: "", category: "Event Operations" });
  };

  const membershipCollections = state.memberships
    .filter((m) => m.status === "Approved")
    .reduce((s, m) => s + (m.amount || 0), 0);

  const manualCollections = (state.financeRecords || [])
    .filter((f) => f.type === "Collection" || f.type === "Budget")
    .reduce((s, f) => s + f.amount, 0);

  const expenses = (state.financeRecords || [])
    .filter((f) => f.type === "Expense")
    .reduce((s, f) => s + f.amount, 0);

  const balance = membershipCollections + manualCollections - expenses;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white border border-navy/10 rounded-3xl p-5 shadow-card">
          <p className="text-xs font-bold uppercase text-slate-500">Total Funds</p>
          <p className="font-display text-2xl font-extrabold text-emerald-600 mt-1">
            ₱{(membershipCollections + manualCollections).toLocaleString()}
          </p>
        </div>
        <div className="bg-white border border-navy/10 rounded-3xl p-5 shadow-card">
          <p className="text-xs font-bold uppercase text-slate-500">Total Expenses</p>
          <p className="font-display text-2xl font-extrabold text-crimson mt-1">
            ₱{expenses.toLocaleString()}
          </p>
        </div>
        <div className="bg-white border border-navy/10 rounded-3xl p-5 shadow-card">
          <p className="text-xs font-bold uppercase text-slate-500">Net Balance</p>
          <p className="font-display text-2xl font-extrabold text-navy mt-1">
            ₱{balance.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <form
          onSubmit={addRecord}
          className="lg:col-span-4 bg-white border border-navy/10 rounded-3xl p-6 shadow-card space-y-3 h-fit"
        >
          <h2 className="font-display text-lg font-bold text-navy flex items-center gap-2">
            <FaWallet className="text-crimson" /> Record Financial Entry
          </h2>
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
          >
            <option>Expense</option>
            <option>Collection</option>
            <option>Budget</option>
          </select>
          <input
            type="text"
            placeholder="Description *"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
            className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
          />
          <input
            type="number"
            placeholder="Amount (₱) *"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            required
            className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
          />
          <button
            type="submit"
            className="w-full bg-crimson hover:bg-navy text-yellow font-bold py-3 rounded-full text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
          >
            <FaPlus /> Save Entry
          </button>
        </form>

        <div className="lg:col-span-8 bg-white border border-navy/10 rounded-3xl p-6 shadow-card">
          <h3 className="font-display text-lg font-bold text-navy mb-4">
            Financial Ledger
          </h3>
          {(state.financeRecords || []).length === 0 ? (
            <p className="text-xs text-slate-500 py-8 text-center">
              No manual financial entries recorded yet.
            </p>
          ) : (
            <div className="space-y-2.5">
              {state.financeRecords.map((f) => (
                <div
                  key={f.id}
                  className="flex items-center justify-between px-4 py-3 rounded-2xl bg-ivory border border-navy/10 text-sm"
                >
                  <div>
                    <p className="font-bold text-navy">{f.title}</p>
                    <p className="text-xs text-slate-500">
                      {f.type} • {f.date}
                    </p>
                  </div>
                  <span
                    className={`font-bold ${
                      f.type === "Expense" ? "text-crimson" : "text-emerald-700"
                    }`}
                  >
                    {f.type === "Expense" ? "-" : "+"}₱{f.amount.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   RBAC & AUDIT LOGS MODULE
============================================================ */
export function RbacAndLogsModule({ state, commitState, mode }) {
  const [userForm, setUserForm] = useState({
    name: "",
    email: "",
    role: "ssc_pio",
    organization: "Supreme Student Council",
  });

  const addUser = (e) => {
    e.preventDefault();
    if (!userForm.name.trim() || !userForm.email.trim()) return;
    commitState(
      (prev) => ({
        ...prev,
        users: [
          ...(prev.users || []),
          { id: `usr-${Date.now()}`, ...userForm, status: "Active" },
        ],
      }),
      `Added user ${userForm.email}`,
      "System"
    );
    setUserForm({
      name: "",
      email: "",
      role: "ssc_pio",
      organization: "Supreme Student Council",
    });
  };

  if (mode === "audit") {
    return (
      <div className="bg-white border border-navy/10 rounded-3xl p-6 shadow-card">
        <h2 className="font-display text-lg font-bold text-navy flex items-center gap-2 mb-4">
          <FaHistory className="text-crimson" /> Administrative Audit Logs
        </h2>
        {(state.auditLogs || []).length === 0 ? (
          <p className="text-xs text-slate-500 py-8 text-center">
            No administrative changes recorded in this session yet.
          </p>
        ) : (
          <div className="space-y-2.5">
            {state.auditLogs.map((log) => (
              <div
                key={log.id}
                className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-ivory border border-navy/10 text-xs"
              >
                <div>
                  <span className="font-bold text-crimson mr-2">[{log.module}]</span>
                  <span className="font-semibold text-navy">{log.action}</span>
                </div>
                <span className="text-slate-500">
                  {log.actor} • {log.timestamp}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-12 gap-6">
        <form
          onSubmit={addUser}
          className="lg:col-span-4 bg-white border border-navy/10 rounded-3xl p-6 shadow-card space-y-3 h-fit"
        >
          <h2 className="font-display text-lg font-bold text-navy flex items-center gap-2">
            <FaShieldAlt className="text-crimson" /> Assign Role Account
          </h2>
          <input
            type="text"
            placeholder="Full Name *"
            value={userForm.name}
            onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
            required
            className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
          />
          <input
            type="email"
            placeholder="Email *"
            value={userForm.email}
            onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
            required
            className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
          />
          <select
            value={userForm.role}
            onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-navy/10 text-sm"
          >
            {RBAC_ROLES.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="w-full bg-crimson hover:bg-navy text-yellow font-bold py-3 rounded-full text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
          >
            <FaPlus /> Add Account
          </button>
        </form>

        <div className="lg:col-span-8 bg-white border border-navy/10 rounded-3xl p-6 shadow-card space-y-4">
          <h3 className="font-display text-lg font-bold text-navy">
            Role-Based Access Control (RBAC) Matrix
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {RBAC_ROLES.map((r) => (
              <div
                key={r.id}
                className="p-4 rounded-2xl bg-ivory border border-navy/10"
              >
                <p className="font-bold text-sm text-navy">{r.label}</p>
                <p className="text-xs text-slate-600 mt-0.5">{r.description}</p>
                <p className="text-[10px] font-bold uppercase text-crimson mt-2">
                  Access: {r.permissions.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
