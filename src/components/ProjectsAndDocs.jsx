import { motion } from "framer-motion";
import { FaProjectDiagram, FaFilePdf, FaDownload } from "react-icons/fa";
import { useSiteStore } from "../utils/adminStore";

export default function ProjectsAndDocs() {
  const { projects, documents } = useSiteStore();
  const publicDocs = documents.filter((d) => d.visibility !== "Private");

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 bg-ivory text-navy">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* PROJECTS & PROGRAMS */}
        <div>
          <div className="mb-10">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.24em] text-crimson mb-2">
              Initiatives & Impact
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-navy">
              Projects & Programs
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((proj, i) => (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: i * 0.06 }}
                className="bg-white border border-navy/10 rounded-3xl p-6 shadow-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="w-10 h-10 rounded-xl bg-crimson/10 text-crimson flex items-center justify-center">
                      <FaProjectDiagram />
                    </span>
                    <span className="px-3 py-1 rounded-full bg-navy/10 text-navy text-[11px] font-bold">
                      {proj.status}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-navy mb-2">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {proj.objectives}
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-navy/10">
                  <div className="flex justify-between text-[11px] font-bold">
                    <span className="text-slate-500">{proj.committee}</span>
                    <span className="text-crimson">{proj.progress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-ivory border border-navy/10 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-crimson to-navy rounded-full"
                      style={{ width: `${proj.progress}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* OFFICIAL DOCUMENTS */}
        <div id="documents">
          <div className="mb-8">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.24em] text-crimson mb-2">
              Transparency & Governance
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-navy">
              Official Documents
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {publicDocs.map((doc) => (
              <div
                key={doc.id}
                className="bg-white border border-navy/10 rounded-2xl p-5 shadow-card flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-11 h-11 rounded-xl bg-crimson/10 text-crimson flex items-center justify-center text-lg shrink-0">
                    <FaFilePdf />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-navy truncate">
                      {doc.title}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {doc.category} • Updated {doc.updatedAt}
                    </p>
                  </div>
                </div>

                <a
                  href={doc.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-crimson hover:bg-navy text-yellow text-xs font-bold transition"
                >
                  <FaDownload className="text-[10px]" /> Open
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
