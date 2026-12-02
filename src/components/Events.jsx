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
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.24em] text-crimson mb-3">
            Programs & Initiatives
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-navy">
            Upcoming SSC Events
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto rounded-full mt-4" />
        </div>

        {/* EVENTS GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-7">
          {visibleEvents.map((event, i) => {
            const isOngoing = event.date === "Ongoing";
            return (
              <motion.div
                key={`${event.title}-${i}`}
                className="
                  bg-white text-navy p-7 rounded-3xl
                  border border-navy/10
                  shadow-card hover:shadow-editorial hover:border-gold/50
                  hover:-translate-y-1.5 transition-all duration-300
                  flex flex-col justify-between
                "
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
              >
                <div>
                  {/* DATE */}
                  <div className="flex items-center gap-2 mb-4 text-crimson">
                    <FaCalendarAlt className="text-sm" />
                    <p className="text-xs font-bold uppercase tracking-wider">
                      {event.date}
                    </p>
                  </div>

                  {/* TITLE */}
                  <h3 className="font-display text-xl font-bold text-navy mb-3">
                    {event.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {event.description}
                  </p>
                </div>

                {/* STATUS */}
                <div
                  className={`mt-6 self-start px-4 py-1.5 rounded-full text-xs font-bold tracking-wide ${
                    isOngoing
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-crimson/10 text-crimson border border-crimson/20"
                  }`}
                >
                  {isOngoing ? "● Active Program" : "🚧 Coming Soon"}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* SEE MORE BUTTON */}
        <div className="mt-14 text-center">
          <button
            onClick={() => setShowMore((prev) => !prev)}
            className="
              inline-flex items-center gap-2.5
              bg-crimson hover:bg-navy text-yellow
              px-8 py-3.5 rounded-full
              font-bold text-sm tracking-wide
              shadow-card hover:shadow-editorial
              transition-all duration-300
            "
          >
            {showMore ? (
              <>
                See Less Events <FaArrowUp className="text-xs" />
              </>
            ) : (
              <>
                See More Events <FaArrowDown className="text-xs" />
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
