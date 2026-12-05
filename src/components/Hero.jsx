import { motion } from "framer-motion";
import { FaArrowRight, FaChevronDown, FaAward, FaUsers, FaCalendarCheck } from "react-icons/fa";
import heroBg from "../assets/hero-bg.jpg";
import { useSiteStore } from "../utils/adminStore";

const pillars = [
  { label: "Empowering Student Leaders", icon: <FaAward /> },
  { label: "Promoting Community Involvement", icon: <FaUsers /> },
  { label: "Organizing Annual Events", icon: <FaCalendarCheck /> },
];

export default function Hero() {
  const { siteSettings } = useSiteStore();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center text-ivory overflow-hidden pt-28 pb-24"
    >
      {/* Background Video with Hero Poster Fallback */}
      <video
        className="absolute inset-0 w-full h-full object-cover scale-105"
        autoPlay
        loop
        muted
        playsInline
        poster={heroBg}
      >
        <source
          src={`${process.env.PUBLIC_URL}/assets/ssc-video.mp4`}
          type="video/mp4"
        />
      </video>

      {/* Rich Editorial Scrim */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy/95 via-crimson/80 to-navy/95" />

      {/* Subtle Ambient Glow */}
      <div className="absolute w-[32rem] h-[32rem] bg-yellow/10 rounded-full -top-24 -right-24 filter blur-3xl pointer-events-none" />
      <div className="absolute w-[28rem] h-[28rem] bg-crimson/30 rounded-full -bottom-24 -left-24 filter blur-3xl pointer-events-none" />

      {/* Split Editorial Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-12 gap-12 items-center">
        {/* LEFT COLUMN: HEADLINE & CTAs */}
        <motion.div
          className="lg:col-span-7 text-center lg:text-left"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-gold/40 text-yellow text-xs font-bold uppercase tracking-[0.22em] mb-6">
            {siteSettings.eyebrow}
          </span>

          <h1 className="font-display text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-ivory mb-6 leading-[1.06]">
            {siteSettings.heroTitle}{" "}
            <span className="text-yellow italic font-bold block sm:inline">
              {siteSettings.heroHighlight}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-ivory/85 max-w-xl mx-auto lg:mx-0 mb-3 leading-relaxed">
            {siteSettings.heroSubtitle}
          </p>

          <p className="font-display italic text-lg sm:text-xl text-yellow font-bold mb-8">
            “{siteSettings.slogan || "Sa AMA, Una Ka!"}”
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <a
              href="#about"
              className="inline-flex items-center gap-2.5 bg-yellow text-crimson font-bold px-7 py-3.5 rounded-full hover:bg-ivory transition shadow-editorial transform hover:-translate-y-0.5"
            >
              Learn More <FaArrowRight className="text-xs" />
            </a>

            <a
              href="#events"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/25 text-ivory font-semibold px-7 py-3.5 rounded-full hover:bg-white/20 transition"
            >
              Upcoming Events
            </a>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: EDITORIAL COUNCIL CARD */}
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="bg-white/10 backdrop-blur-xl border border-gold/30 rounded-3xl p-6 sm:p-8 shadow-editorial">
            <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-yellow font-bold">
                  {siteSettings.academicYear}
                </p>
                <h2 className="font-display text-xl font-bold text-ivory mt-0.5">
                  Core Pillars
                </h2>
              </div>
              <span className="px-3 py-1 rounded-full bg-yellow/20 border border-gold/40 text-yellow text-xs font-bold">
                {siteSettings.councilBadge}
              </span>
            </div>

            <div className="space-y-3.5">
              {pillars.map((pillar, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.45 }}
                  className="flex items-center gap-4 p-3.5 rounded-2xl bg-navy/50 border border-white/10 hover:border-gold/40 transition"
                >
                  <span className="w-10 h-10 rounded-xl bg-yellow text-crimson flex items-center justify-center text-base shrink-0">
                    {pillar.icon}
                  </span>
                  <span className="text-sm font-semibold text-ivory">
                    {pillar.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full border border-gold/40 bg-white/5 backdrop-blur-sm flex items-center justify-center text-yellow hover:bg-white/15 transition"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <FaChevronDown className="text-sm" />
      </motion.a>
    </section>
  );
}
