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
    color: "from-crimson to-navy",
  },
  {
    title: "Our Vision",
    desc: "To build a vibrant, inclusive, and student-driven campus community where everyone is encouraged to learn, contribute, and excel.",
    icon: "🌟",
    color: "from-navy to-crimson",
  },
  {
    title: "Our Values",
    desc: "Excellence, Teamwork, Integrity, Creativity, and Service — the core principles that guide SSC-FORTIS in everything we do.",
    icon: "💡",
    color: "from-crimson via-navy to-crimson",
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
    <span ref={ref} className="font-display text-3xl md:text-4xl font-extrabold text-crimson">
      {count}+
    </span>
  );
}

/* ================= VERTICAL CAROUSEL ================= */

function VerticalCarousel({ items }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false });

  return (
    <div ref={ref} className="relative overflow-hidden h-[360px] rounded-3xl">
      <motion.div
        className="flex flex-col gap-5"
        animate={inView ? { y: ["0%", "-50%"] } : {}}
        transition={{ duration: 22, ease: "linear", repeat: Infinity }}
      >
        {[...items, ...items].map((card, i) => (
          <div
            key={i}
            className={`bg-gradient-to-br ${card.color} text-ivory p-6 rounded-2xl shadow-card border border-gold/25`}
          >
            <div className="text-2xl mb-2">{card.icon}</div>
            <h3 className="font-display text-lg font-bold text-yellow mb-1.5">
              {card.title}
            </h3>
            <p className="text-sm text-ivory/90 leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* ================= MAIN ================= */

export default function About() {
  return (
    <section id="about" className="bg-ivory py-24 px-4 sm:px-6 text-navy">
      <motion.div
        className="max-w-4xl mx-auto text-center mb-16"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="inline-block text-xs font-bold uppercase tracking-[0.24em] text-crimson mb-3">
          Who We Are
        </span>
        <h2 className="font-display text-4xl md:text-5xl font-extrabold text-navy mb-4">
          About SSC–FORTIS
        </h2>
        <div className="w-16 h-1 bg-gold mx-auto rounded-full mb-5" />
        <p className="text-base md:text-lg max-w-2xl mx-auto text-slate-600 leading-relaxed">
          Developing leaders, empowering students, and creating meaningful impact across the campus community.
        </p>
      </motion.div>

      <div className="max-w-7xl mx-auto grid gap-14 lg:grid-cols-2">
        {/* LEFT */}
        <div className="space-y-12">
          <div className="grid sm:grid-cols-3 gap-5">
            {stats.map((s, i) => (
              <div
                key={i}
                className="bg-white border border-navy/10 p-6 rounded-2xl text-center shadow-card hover:-translate-y-1 transition"
              >
                <CountUp value={s.value} />
                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          <div>
            <h3 className="font-display text-2xl font-bold text-navy mb-6 flex items-center gap-2.5">
              <span>👥</span> Core Officers
            </h3>
            <div className="grid grid-cols-2 gap-5">
              {coreOfficers.map((o, i) => (
                <div
                  key={i}
                  className="bg-white border border-navy/10 p-5 rounded-2xl text-center shadow-card hover:border-gold/60 hover:-translate-y-1 transition"
                >
                  <img
                    src={o.photo}
                    alt={o.name}
                    className="w-20 h-20 mx-auto rounded-full border-2 border-gold mb-3 object-cover shadow-sm"
                  />
                  <h4 className="font-bold text-sm text-navy">{o.name}</h4>
                  <p className="text-xs text-crimson font-semibold mt-0.5">{o.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-2xl font-bold text-navy mb-6 flex items-center gap-2.5">
              <span>🏆</span> Achievements
            </h3>
            <div className="grid gap-3">
              {achievements.map((a, i) => (
                <div
                  key={i}
                  className="bg-white border border-navy/10 border-l-4 border-l-crimson px-5 py-4 rounded-xl text-sm font-medium text-slate-700 shadow-sm"
                >
                  {a}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-12">
          <div>
            <h3 className="font-display text-2xl font-bold text-navy mb-6">
              🎯 Mission • Vision • Values
            </h3>
            <VerticalCarousel items={aboutCards} />
          </div>

          {/* COMMITTEES */}
          <div>
            <h3 className="font-display text-2xl font-bold text-navy mb-6">
              🧑‍🤝‍🧑 Committees
            </h3>

            <div className="grid sm:grid-cols-2 gap-6">
              {committees.map((c, i) => (
                <div
                  key={i}
                  className="bg-white border border-navy/10 rounded-2xl p-5 shadow-card"
                >
                  <h4 className="text-sm font-bold uppercase tracking-wider mb-4 text-crimson">
                    {c.name}
                  </h4>

                  <div className="grid grid-cols-2 gap-3">
                    {c.members.map((m, idx) => (
                      <div
                        key={idx}
                        className="bg-ivory border border-navy/10 p-3 rounded-xl text-center"
                      >
                        <img
                          src={m.photo}
                          alt={m.name}
                          className="w-14 h-14 mx-auto rounded-full border-2 border-gold mb-2 object-cover"
                        />
                        <p className="text-xs font-bold text-navy leading-tight">
                          {m.name}
                        </p>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          {m.role}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
