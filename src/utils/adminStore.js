// Live Site & Admin Store (localStorage-backed, zero dummy/fake records)
import { useState, useEffect } from "react";

const STORAGE_KEY = "ssc_fortis_live_store_v2";
export const STORE_EVENT = "ssc-store-updated";

export const DEFAULT_SITE_STATE = {
  siteSettings: {
    eyebrow: "AMA Computer College Lipa • SSC–FORTIS",
    heroTitle: "Supreme Student",
    heroHighlight: "Council",
    heroSubtitle:
      "Empowering student leaders, promoting community involvement, and making campus life unforgettable.",
    academicYear: "Academic Year 2025–2026",
    councilBadge: "FORTIS",
    contactEmail: "sscfortis@gmail.com",
  },
  featuredEvent: {
    title: "Educational Tour 2026",
    date: "March 12, 2026",
    targetDate: "2026-03-12T04:30:00",
    description:
      "Students will visit PAGASA, BSP Money Museum, Mall of Asia and Enchanted Kingdom.",
  },
  announcements: [
    {
      id: "ann-1",
      title: "LinTECH na FEB-Ibig 2.0",
      date: "February 12, 2026",
      category: "SSC News",
      status: "Published",
      description:
        "Celebrating innovation and creativity through competitions and booths.",
    },
    {
      id: "ann-2",
      title: "SSC Consultation",
      date: "March 20, 2026",
      category: "SSC News",
      status: "Published",
      description: "Open discussion between SSC officers and students.",
    },
  ],
  events: [
    {
      id: "evt-1",
      title: "Local Sportfest",
      date: "To Be Announced",
      status: "Upcoming",
      description:
        "A campus-wide sports celebration promoting teamwork, school spirit, and healthy competition among students.",
    },
    {
      id: "evt-2",
      title: "AMA Summit 2026",
      date: "To Be Announced",
      status: "Upcoming",
      description:
        "Flagship leadership summit with keynote speakers and interactive workshops.",
    },
    {
      id: "evt-3",
      title: "Tree Planting Program",
      date: "To Be Announced",
      status: "Upcoming",
      description:
        "Annual environmental initiative promoting sustainability and community engagement.",
    },
    {
      id: "evt-4",
      title: "MR & MS ECO Global",
      date: "To Be Announced",
      status: "Upcoming",
      description:
        "Values-driven pageant advocating SDGs, environmental awareness, and youth leadership.",
    },
    {
      id: "evt-5",
      title: "Project ACE",
      date: "Ongoing",
      status: "Ongoing",
      description:
        "Assistant Care with Excellence (ACE) is an SSC-led student support initiative focused on academic assistance, peer mentoring, and student welfare.",
    },
    {
      id: "evt-6",
      title: "SSC Printing Services",
      date: "Ongoing",
      status: "Ongoing",
      description:
        "Affordable and student-friendly printing services provided by the SSC to support academic and organizational needs.",
    },
    {
      id: "evt-7",
      title: "hAMAgsikan",
      date: "To Be Announced",
      status: "Upcoming",
      description:
        "A cultural and arts-centered program celebrating Filipino creativity, music, spoken word, and campus talent.",
    },
  ],
  officers: [
    {
      id: "off-1",
      name: "Mr. Tristan Jorge Cuartero",
      role: "Adviser",
      photo: "assets/adviser.jpg",
      type: "Adviser",
      active: true,
    },
    {
      id: "off-2",
      name: "John Mark M. Espiritu",
      role: "President",
      photo: "assets/JohnMark.JPG",
      type: "Officer",
      active: true,
    },
    {
      id: "off-3",
      name: "Regine Suarez Candido",
      role: "Internal Vice President",
      photo: "assets/Suarez.JPG",
      type: "Officer",
      active: true,
    },
    {
      id: "off-4",
      name: "Kathleen Thea D. Recede",
      role: "External Vice President",
      photo: "assets/kthea.jpg",
      type: "Officer",
      active: true,
    },
    {
      id: "off-5",
      name: "Vanessa Mendoza Sangalang",
      role: "Secretary",
      photo: "assets/vanessa.jpg",
      type: "Officer",
      active: true,
    },
    {
      id: "off-6",
      name: "Kathryne Anne Garcia Sapon",
      role: "Treasurer | Auditor",
      photo: "assets/Kathsapon.JPG",
      type: "Officer",
      active: true,
    },
    {
      id: "off-7",
      name: "Nadine G. De Guzman",
      role: "Board of Director",
      photo: "assets/nadine.jpg",
      type: "Officer",
      active: true,
    },
    {
      id: "off-8",
      name: "Marvin Paul Orozco",
      role: "Board of Director",
      photo: "assets/marvin.jpg",
      type: "Officer",
      active: true,
    },
    {
      id: "off-9",
      name: "Benji Alurin Maquiñana",
      role: "Committee Head – GAD",
      photo: "assets/benji.jpg",
      type: "Officer",
      active: true,
    },
    {
      id: "off-10",
      name: "Rodolfo C. Guce III",
      role: "Committee Head – Health & Sports",
      photo: "assets/dither.JPG",
      type: "Officer",
      active: true,
    },
    {
      id: "off-11",
      name: "Charles Lois Neil Tan Viñalon",
      role: "Committee Head – Tech Ops",
      photo: "assets/CharlesLois.JPG",
      type: "Officer",
      active: true,
    },
    {
      id: "off-12",
      name: "Bejay Allen G. Macatangay",
      role: "Committee Head – Tech Ops",
      photo: "assets/bejay.jpg",
      type: "Officer",
      active: true,
    },
    {
      id: "off-13",
      name: "Florencio John B. Fonte III",
      role: "Graphic Designer / Layout",
      photo: "assets/fonte.jpg",
      type: "Officer",
      active: true,
    },
  ],
  // Real student submissions only (starts empty, no dummy records)
  memberships: [],
  inquiries: [],
};

export function loadAdminState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_SITE_STATE,
      ...parsed,
      siteSettings: {
        ...DEFAULT_SITE_STATE.siteSettings,
        ...(parsed.siteSettings || {}),
      },
      featuredEvent: {
        ...DEFAULT_SITE_STATE.featuredEvent,
        ...(parsed.featuredEvent || {}),
      },
    };
  } catch {
    return DEFAULT_SITE_STATE;
  }
}

export function saveAdminState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent(STORE_EVENT));
  } catch (err) {
    console.error("Failed to save store state", err);
  }
}

export function resetAdminState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new CustomEvent(STORE_EVENT));
  } catch {
    // ignore
  }
  return DEFAULT_SITE_STATE;
}

export function addInquiry({ sender, email, subject = "Website Contact", message }) {
  const current = loadAdminState();
  const next = {
    ...current,
    inquiries: [
      {
        id: `INQ-${Date.now().toString().slice(-5)}`,
        sender,
        email,
        subject,
        message,
        date: new Date().toISOString().slice(0, 10),
        status: "Open",
      },
      ...current.inquiries,
    ],
  };
  saveAdminState(next);
}

export function addMembershipSubmission({
  studentName,
  studentId = "N/A",
  program = "Student",
  amount = 100,
  method = "GCash",
  reference = "Uploaded Proof",
}) {
  const current = loadAdminState();
  const next = {
    ...current,
    memberships: [
      {
        id: `MEM-${Date.now().toString().slice(-6)}`,
        studentName,
        studentId,
        program,
        amount,
        method,
        reference,
        submittedAt: new Date().toLocaleString(),
        status: "Pending",
      },
      ...current.memberships,
    ],
  };
  saveAdminState(next);
}

export function useSiteStore() {
  const [siteState, setSiteState] = useState(() => loadAdminState());

  useEffect(() => {
    const sync = () => setSiteState(loadAdminState());
    window.addEventListener("storage", sync);
    window.addEventListener(STORE_EVENT, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(STORE_EVENT, sync);
    };
  }, []);

  return siteState;
}
