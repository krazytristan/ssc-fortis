import { motion } from "framer-motion";
import { FaCalendarAlt, FaArrowUp, FaArrowDown } from "react-icons/fa";
import { useState } from "react";

/* ================= EVENTS DATA ================= */

const events = [
  {
    title: "Local Sportfest",
    date: "To Be Announced",
    description:
      "A campus-wide sports celebration promoting teamwork, school spirit, and healthy competition among students.",
  },
  {
    title: "AMA Summit 2026",
    date: "To Be Announced",
    description:
      "Flagship leadership summit with keynote speakers and interactive workshops.",
  },
  {
    title: "Tree Planting Program",
    date: "To Be Announced",
    description:
      "Annual environmental initiative promoting sustainability and community engagement.",
  },
  {
    title: "MR & MS ECO Global",
    date: "To Be Announced",
    description:
      "Values-driven pageant advocating SDGs, environmental awareness, and youth leadership.",
  },
  {
    title: "Project ACE",
    date: "Ongoing",
    description:
      "Assistant Care with Excellence (ACE) is an SSC-led student support initiative focused on academic assistance, peer mentoring, and student welfare.",
  },
  {
    title: "SSC Printing Services",
    date: "Ongoing",
    description:
      "Affordable and student-friendly printing services provided by the SSC to support academic and organizational needs.",
  },
  {
    title: "hAMAgsikan",
    date: "To Be Announced",
    description:
      "A cultural and arts-centered program celebrating Filipino creativity, music, spoken word, and campus talent.",
  },
];

/* ================= COMPONENT ================= */

export default function Events() {
  const [showMore, setShowMore] = useState(false);

  const visibleEvents = showMore ? events : events.slice(0, 4);

  return (
    <section
      id="events"
      className="relative py-24 px-4 sm:px-6 bg-ivory text-navy overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.24em] text-crimson mb-2">
              Programs & Initiatives
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-navy">
              Upcoming SSC Events
            </h2>
          </div>

          <button
            onClick={() => setShowMore((prev) => !prev)}
            className="
              self-start md:self-auto inline-flex items-center gap-2.5
              bg-crimson hover:bg-navy text-yellow
              px-6 py-3 rounded-full
              font-bold text-xs uppercase tracking-wider
              shadow-card transition-all duration-300
            "
          >
            {showMore ? (
              <>
                See Less Events <FaArrowUp className="text-[11px]" />
              </>
            ) : (
              <>
                See All {events.length} Events <FaArrowDown className="text-[11px]" />
              </>
            )}
          </button>
        </div>

        {/* NUMBERED EDITORIAL GRID */}
        <div className="grid md:grid-cols-2 gap-6">
          {visibleEvents.map((event, i) => {
            const isOngoing = event.date === "Ongoing";
            const num = String(i + 1).padStart(2, "0");
            return (
              <motion.div
                key={`${event.title}-${i}`}
                className="
                  bg-white text-navy p-7 rounded-3xl
                  border border-navy/10
                  shadow-card hover:shadow-editorial hover:border-gold/60
                  hover:-translate-y-1 transition-all duration-300
                  flex flex-col justify-between
                "
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="font-display text-3xl font-extrabold text-gold/80">
                      {num}
                    </span>
                    <span
                      className={`px-3.5 py-1 rounded-full text-xs font-bold tracking-wide ${
                        isOngoing
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-crimson/10 text-crimson border border-crimson/20"
                      }`}
                    >
                      {isOngoing ? "● Active Program" : "🚧 Coming Soon"}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-navy mb-2">
                    {event.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {event.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-navy/10 flex items-center gap-2 text-crimson text-xs font-bold uppercase tracking-wider">
                  <FaCalendarAlt />
                  <span>{event.date}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
