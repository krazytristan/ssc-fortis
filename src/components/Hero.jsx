import { motion } from "framer-motion";
import { FaArrowRight, FaChevronDown } from "react-icons/fa";
import sscVideo from "../assets/ssc-video.mp4";

const achievements = [
  "Empowering Student Leaders",
  "Promoting Community Involvement",
  "Organizing Annual Events",
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center text-ivory overflow-hidden pt-20"
    >
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover scale-105"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={sscVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Editorial Gradient Scrim */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy/85 via-crimson/70 to-navy/95" />

      {/* Subtle Ambient Glows */}
      <motion.div
        className="absolute w-80 h-80 bg-yellow/15 rounded-full top-20 -left-16 filter blur-3xl pointer-events-none"
        animate={{ y: [0, 24, 0], x: [0, 14, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-96 h-96 bg-crimson/35 rounded-full bottom-10 -right-16 filter blur-3xl pointer-events-none"
        animate={{ y: [0, -20, 0], x: [0, -18, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Hero Content */}
      <motion.div
        className="relative z-10 max-w-4xl px-6 flex flex-col items-center"
        initial={{ opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-gold/40 text-yellow text-xs font-bold uppercase tracking-[0.22em] mb-6">
          AMA Computer College Lipa • SSC–FORTIS
        </span>

        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-ivory mb-6 leading-[1.08] drop-shadow-xl">
          Supreme Student{" "}
          <span className="text-yellow italic font-bold">Council</span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-ivory/90 max-w-2xl mb-9 leading-relaxed font-normal">
          Empowering student leaders, promoting community involvement, and making campus life unforgettable.
        </p>

        {/* Pillar Badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              className="bg-white/10 backdrop-blur-md border border-gold/30 text-ivory px-4 py-2 rounded-full text-xs sm:text-sm font-medium shadow-sm cursor-default hover:bg-white/15 transition"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + index * 0.12 }}
            >
              <span className="text-yellow mr-1.5">✦</span>
              {item}
            </motion.div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4">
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

      {/* Scroll Down Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full border border-gold/40 bg-white/5 backdrop-blur-sm flex items-center justify-center text-yellow hover:bg-white/15 transition"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <FaChevronDown className="text-sm" />
      </motion.a>
    </section>
  );
}
