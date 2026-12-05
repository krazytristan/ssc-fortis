import { MotionConfig } from "framer-motion";
import { HashRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FloatingBooklet from "./components/FloatingBooklet";
import FloatingDock from "./components/FloatingDock";
import MembershipFee from "./components/MembershipFee";
import About from "./components/About";
import Announcements from "./components/Announcements";
import Events from "./components/Events";
import Organizations from "./components/Organizations";
import ProjectsAndDocs from "./components/ProjectsAndDocs";
import Officers from "./components/Officers";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AdminPage from "./pages/AdminPage";

/* ✅ GLOBAL */
import CookieConsent from "./components/CookieConsent";

function PublicHome() {
  return (
    <div
      className="
        relative
        min-h-screen w-full
        font-sans text-gray-900
        bg-ivory
        overflow-x-hidden
        print:bg-white
      "
    >
      {/* 🔐 COOKIE CONSENT (TOP LAYER) */}
      <CookieConsent />

      {/* 🔝 NAVIGATION */}
      <Navbar />

      {/* 🧠 MAIN CONTENT */}
      <main className="relative z-0">
        {/* 🦸 HERO */}
        <Hero />

        {/* 💳 MEMBERSHIP */}
        <section>
          <MembershipFee />
        </section>

        {/* ℹ️ ABOUT SSC */}
        <section>
          <About />
        </section>

        {/* 📣 ANNOUNCEMENTS */}
        <section>
          <Announcements />
        </section>

        {/* 📅 UPCOMING EVENTS */}
        <section>
          <Events />
        </section>

        {/* 🏛️ STUDENT ORGANIZATIONS */}
        <section>
          <Organizations />
        </section>

        {/* 🚀 PROJECTS & DOCUMENTS */}
        <section>
          <ProjectsAndDocs />
        </section>

        {/* 🏛️ SSC OFFICERS */}
        <section>
          <Officers />
        </section>

        {/* 📬 CONTACT */}
        <section>
          <Contact />
        </section>
      </main>

      {/* 📘 FLOATING ACCOMPLISHMENT BOOK & DOCK (GLOBAL OVERLAY) */}
      <FloatingBooklet />
      <FloatingDock />

      {/* 🦶 FOOTER */}
      <Footer />
    </div>
  );
}

function App() {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <HashRouter>
        <Routes>
          <Route path="/" element={<PublicHome />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<PublicHome />} />
        </Routes>
      </HashRouter>
    </MotionConfig>
  );
}

export default App;
