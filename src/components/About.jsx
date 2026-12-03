import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/* ================= YEARS ================= */
const foundingYear = 2025;
const currentYear = new Date().getFullYear();

/* ================= DATA ================= */

const aboutCards = [
  {
    title: "Our Mission",
    desc: "To empower students through leadership opportunities, community service, and collaborative initiatives that inspire growth and responsibility.",
    icon: "🎯",
    accent: "from-crimson to-navy",
  },
  {
    title: "Our Vision",
    desc: "To build a vibrant, inclusive, and student-driven campus community where everyone is encouraged to learn, contribute, and excel.",
    icon: "🌟",
    accent: "from-navy to-crimson",
  },
  {
    title: "Our Values",
    desc: "Excellence, Teamwork, Integrity, Creativity, and Service — the core principles that guide SSC-FORTIS in everything we do.",
    icon: "💡",
    accent: "from-crimson via-navy to-crimson",
  },
];

const stats = [
  { label: "Years of Service", value: currentYear - foundingYear },
  { label: "Major Events", value: 15 },
  { label: "Student Leaders", value: 30 },
];

const coreOfficers = [
  { name: "John Mark M. Espiritu", role: "President", photo: "assets/JohnMark.JPG" },
  { name: "Regine Suarez Candido", role: "Internal Vice President", photo: "assets/Suarez.JPG" },
  { name: "Kathleen Thea D. Recede", role: "External Vice President", photo: "assets/kthea.jpg" },
  { name: "Vanessa Mendoza Sangalang", role: "Secretary", photo: "assets/vanessa.jpg" },
];

const committees = [
  {
    name: "Gender and Development",
    members: [
      { name: "Benji Alurin Maquina", role: "Committee Head", photo: "assets/benji.jpg" },
    ],
  },
  {
    name: "Technical Operations",
    members: [
      { name: "Bejay Allen G. Macatangay", role: "Committee Head", photo: "assets/bejay.jpg" },
      { name: "Charles Lois Neil Tan Viñalon", role: "Member", photo: "assets/CharlesLois.JPG" },
    ],
  },
  {
    name: "Creatives & Media",
    members: [
      { name: "Florencio John B. Fonte III", role: "Graphic Designer", photo: "assets/fonte.jpg" },
    ],
  },
  {
    name: "Finance & Audit",
    members: [
      { name: "Kathryne Anne Garcia Sapon", role: "Treasurer | Auditor", photo: "assets/Kathsapon.JPG" },
    ],
  },
  {
    name: "Board of Directors",
    members: [
      { name: "Nadine G. De Guzman", role: "Director", photo: "assets/nadine.jpg" },
      { name: "Marvin Paul Orozco", role: "Director", photo: "assets/marvin.jpg" },
    ],
  },
];

const achievements = [
  "🏆 Outstanding Student Leadership Award",
  "🌱 Annual Community Outreach & Tree Planting Programs",
  "🎓 Successful Leadership Summits & Workshops",
  "🤝 Strong Partnerships with Student Organizations",
];

/* ================= COUNT UP ================= */

function CountUp({ value }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let current = 0;
    const step = Math.ceil(value / 60);

    const timer = setInterval(() => {
      current += step;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else setCount(current);
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-display text-2xl sm:text-4xl md:text-5xl font-extrabold text-crimson">
      {count}+
    </span>
  );
}

/* ================= MAIN ================= */

export default function About() {
  return (
    <section id="about" className="bg-ivory py-24 px-4 sm:px-6 text-navy">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* SECTION HEADER */}
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.24em] text-crimson mb-3">
            Who We Are
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-navy mb-4">
            About SSC–FORTIS
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto rounded-full mb-5" />
          <p className="text-base md:text-lg text-slate-600 leading-relaxed">
            Developing leaders, empowering students, and creating meaningful impact across the campus community.
          </p>
        </motion.div>

        {/* BENTO ROW 1: STATS + MISSION/VISION/VALUES */}
        <div className="grid lg:grid-cols-12 gap-6">
          {/* STATS COLUMN */}
          <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-2.5 sm:gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.08 }}
                className="bg-white border border-navy/10 p-3.5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-card flex flex-col justify-center items-center lg:items-start text-center lg:text-left"
              >
                <CountUp value={s.value} />
                <p className="mt-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-500 leading-tight">
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* MISSION VISION VALUES BENTO */}
          <div className="lg:col-span-8 grid sm:grid-cols-3 gap-5">
            {aboutCards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.1 }}
                className={`bg-gradient-to-br ${card.accent} text-ivory p-7 rounded-3xl shadow-editorial border border-gold/25 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300`}
              >
                <div>
                  <span className="w-12 h-12 rounded-2xl bg-white/10 border border-gold/30 flex items-center justify-center text-2xl mb-5">
                    {card.icon}
                  </span>
                  <h3 className="font-display text-xl font-bold text-yellow mb-3">
                    {card.title}
                  </h3>
                  <p className="text-sm text-ivory/90 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/15 text-[11px] uppercase tracking-[0.18em] text-yellow/80 font-semibold">
                  SSC–FORTIS Pillar
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CORE OFFICERS SHOWCASE */}
        <div>
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">
                Executive Board
              </span>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-navy mt-1">
                Core Officers
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {coreOfficers.map((o, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.08 }}
                className="bg-white border border-navy/10 p-6 rounded-3xl text-center shadow-card hover:shadow-editorial hover:border-gold/60 hover:-translate-y-1 transition-all duration-300"
              >
                <img
                  src={o.photo}
                  alt={o.name}
                  className="w-24 h-24 mx-auto rounded-full border-2 border-gold mb-4 object-cover shadow-sm"
                />
                <h4 className="font-display font-bold text-base text-navy leading-snug">
                  {o.name}
                </h4>
                <span className="inline-block mt-2 px-3 py-1 rounded-full bg-crimson/10 text-crimson text-xs font-bold">
                  {o.role}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* COMMITTEES & ACHIEVEMENTS BENTO */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* COMMITTEES */}
          <div className="lg:col-span-8">
            <h3 className="font-display text-2xl font-bold text-navy mb-6">
              Standing Committees
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {committees.map((c, i) => (
                <div
                  key={i}
                  className="bg-white border border-navy/10 rounded-2xl p-5 shadow-card"
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider mb-4 text-crimson">
                    {c.name}
                  </h4>

                  <div className="space-y-3">
                    {c.members.map((m, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 bg-ivory border border-navy/10 p-2.5 rounded-xl"
                      >
                        <img
                          src={m.photo}
                          alt={m.name}
                          className="w-11 h-11 rounded-full border border-gold object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-navy leading-tight truncate">
                            {m.name}
                          </p>
                          <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                            {m.role}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ACHIEVEMENTS */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-2xl font-bold text-navy mb-6">
              Key Achievements
            </h3>
            <div className="grid gap-3.5">
              {achievements.map((a, i) => (
                <div
                  key={i}
                  className="bg-white border border-navy/10 border-l-4 border-l-crimson px-5 py-4 rounded-2xl text-sm font-medium text-slate-700 shadow-sm hover:shadow-card transition"
                >
                  {a}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
