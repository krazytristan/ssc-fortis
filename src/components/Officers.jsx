import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef, useState, useCallback } from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

/* ================= OFFICERS DATA ================= */

const members = [
  { name: "Mr. Tristan Jorge Cuartero", role: "Adviser", photo: "assets/adviser.jpg", type: "Adviser" },
  { name: "John Mark M. Espiritu", role: "President", photo: "assets/JohnMark.JPG", type: "Officer" },
  { name: "Regine Suarez Candido", role: "Internal Vice President", photo: "assets/Suarez.JPG", type: "Officer" },
  { name: "Kathleen Thea D. Recede", role: "External Vice President", photo: "assets/kthea.jpg", type: "Officer" },
  { name: "Vanessa Mendoza Sangalang", role: "Secretary", photo: "assets/vanessa.jpg", type: "Officer" },
  { name: "Kathryne Anne Garcia Sapon", role: "Treasurer | Auditor", photo: "assets/Kathsapon.JPG", type: "Officer" },
  { name: "Nadine G. De Guzman", role: "Board of Director", photo: "assets/nadine.jpg", type: "Officer" },
  { name: "Marvin Paul Orozco", role: "Board of Director", photo: "assets/marvin.jpg", type: "Officer" },
  { name: "Benji Alurin Maquiñana", role: "Committee Head – GAD", photo: "assets/benji.jpg", type: "Officer" },
  { name: "Rodolfo C. Guce III", role: "Committee Head – Health & Sports", photo: "assets/dither.JPG", type: "Officer" },
  { name: "Charles Lois Neil Tan Viñalon", role: "Committee Head – Tech Ops", photo: "assets/CharlesLois.JPG", type: "Officer" },
  { name: "Bejay Allen G. Macatangay", role: "Committee Head – Tech Ops", photo: "assets/bejay.jpg", type: "Officer" },
  { name: "Florencio John B. Fonte III", role: "Graphic Designer / Layout", photo: "assets/fonte.jpg", type: "Officer" },
];

const loopMembers = [...members, ...members];

/* ================= COMPONENT ================= */

export default function Officers() {
  const controls = useAnimation();
  const trackRef = useRef(null);
  const containerRef = useRef(null);

  const [maxDrag, setMaxDrag] = useState(0);
  const [currentX, setCurrentX] = useState(0);
  const autoSpeed = 55;

  const startAutoScroll = useCallback(
    (trackWidth, fromX = 0) => {
      controls.start({
        x: [fromX, -trackWidth],
        transition: {
          duration: autoSpeed,
          ease: "linear",
          repeat: Infinity,
        },
      });
    },
    [controls]
  );

  const calculate = useCallback(() => {
    if (!trackRef.current || !containerRef.current) return;

    const trackWidth = trackRef.current.scrollWidth / 2;
    const containerWidth = containerRef.current.offsetWidth;
    const limit = trackWidth - containerWidth;

    setMaxDrag(limit > 0 ? limit : 0);
    startAutoScroll(trackWidth, currentX);
  }, [currentX, startAutoScroll]);

  useEffect(() => {
    calculate();
    window.addEventListener("resize", calculate);
    return () => window.removeEventListener("resize", calculate);
  }, [calculate]);

  return (
    <section
      id="officers"
      className="relative py-24 px-4 overflow-hidden bg-navy"
      style={{
        backgroundImage: "url(assets/ssc-bg2.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* EDITORIAL OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy/92 via-navy/85 to-crimson/90 backdrop-blur-[2px]" />

      {/* CONTENT */}
      <div className="relative z-10">
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.24em] text-yellow/90 mb-3">
            Student Leadership
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-ivory">
            SSC Officers
          </h2>
          <div className="w-16 h-1 bg-yellow mx-auto rounded-full mt-4" />
        </div>

        <div ref={containerRef} className="overflow-hidden">
          <motion.div
            ref={trackRef}
            className="flex space-x-6 cursor-grab active:cursor-grabbing touch-pan-x py-2"
            animate={controls}
            drag="x"
            dragConstraints={{ left: -maxDrag, right: 0 }}
            dragElastic={0.12}
            dragMomentum
            whileTap={{ cursor: "grabbing" }}
            onMouseEnter={() => controls.stop()}
            onTouchStart={() => controls.stop()}
            onDragStart={() => controls.stop()}
            onUpdate={(latest) => {
              if (latest.x !== undefined) setCurrentX(latest.x);
            }}
            onMouseLeave={() =>
              startAutoScroll(trackRef.current.scrollWidth / 2, currentX)
            }
            onTouchEnd={() =>
              startAutoScroll(trackRef.current.scrollWidth / 2, currentX)
            }
            onDragEnd={() =>
              startAutoScroll(trackRef.current.scrollWidth / 2, currentX)
            }
          >
            {loopMembers.map((member, i) => (
              <div
                key={`${member.name}-${i}`}
                className="
                  flex-shrink-0 w-60
                  bg-white/10 backdrop-blur-md
                  border border-gold/30
                  p-5 rounded-3xl
                  shadow-card hover:border-yellow hover:bg-white/15
                  transition-all duration-300
                  text-center relative overflow-hidden
                "
              >
                {/* PHOTO */}
                <div className="w-28 h-28 mx-auto rounded-full overflow-hidden border-2 border-yellow mb-4 shadow-md">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* NAME */}
                <h3 className="font-display text-base font-bold text-ivory leading-snug mb-1.5">
                  {member.name}
                </h3>

                {/* ROLE */}
                <span className="inline-block bg-yellow text-crimson font-bold px-3 py-1 rounded-full text-[11px] mb-4">
                  {member.role}
                </span>

                {/* SOCIAL ICONS */}
                <div className="flex justify-center space-x-4 text-ivory/60">
                  <FaFacebookF size={13} className="hover:text-yellow transition" />
                  <FaInstagram size={13} className="hover:text-yellow transition" />
                  <FaTwitter size={13} className="hover:text-yellow transition" />
                </div>

                {/* TYPE BADGE */}
                <div className="absolute top-3 right-3 bg-crimson/90 border border-gold/30 text-yellow px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  {member.type}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
