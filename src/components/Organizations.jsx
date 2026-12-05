import { useState } from "react";
import { motion } from "framer-motion";
import { FaUsers, FaUserTie, FaCheckCircle } from "react-icons/fa";
import { useSiteStore } from "../utils/adminStore";

export default function Organizations() {
  const { organizations } = useSiteStore();
  const [filter, setFilter] = useState("All");

  const activeOrgs = organizations.filter((o) => o.status !== "Suspended");
  const categories = ["All", ...new Set(activeOrgs.map((o) => o.category))];
  const visible =
    filter === "All"
      ? activeOrgs
      : activeOrgs.filter((o) => o.category === filter);

  return (
    <section
      id="organizations"
      className="py-24 px-4 sm:px-6 bg-navy text-ivory relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.24em] text-yellow mb-2">
              Recognized Student Bodies
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-ivory">
              Student Organizations
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                  filter === cat
                    ? "bg-yellow text-crimson"
                    : "bg-white/10 text-ivory/80 hover:bg-white/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visible.map((org, idx) => (
            <motion.div
              key={org.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: idx * 0.06 }}
              className="bg-white/10 backdrop-blur-md border border-gold/25 rounded-3xl p-6 flex flex-col justify-between hover:border-yellow transition"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-white p-2 flex items-center justify-center shrink-0">
                    <img
                      src={org.logo}
                      alt={org.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-yellow/20 border border-gold/30 text-yellow text-[10px] font-bold uppercase tracking-wider">
                    {org.acronym}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-ivory leading-snug mb-2">
                  {org.name}
                </h3>
                <p className="text-xs text-ivory/75 leading-relaxed mb-4">
                  {org.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-1.5 text-[11px] text-ivory/80">
                <p className="flex items-center gap-2">
                  <FaUserTie className="text-yellow shrink-0" />
                  <span className="truncate">Adviser: {org.adviser}</span>
                </p>
                <p className="flex items-center gap-2">
                  <FaUsers className="text-yellow shrink-0" />
                  <span className="truncate">President: {org.president}</span>
                </p>
                <p className="flex items-center gap-2 text-emerald-300 font-semibold">
                  <FaCheckCircle className="shrink-0" /> {org.status}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
