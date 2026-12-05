// Centralized Live Site & Admin Store (localStorage-backed, zero dummy student submissions)
import { useState, useEffect } from "react";

const STORAGE_KEY = "ssc_fortis_live_store_v3";
export const STORE_EVENT = "ssc-store-updated";

export const RBAC_ROLES = [
  {
    id: "super_admin",
    label: "Super Admin",
    permissions: ["all"],
    description: "Full system access across all modules and settings",
  },
  {
    id: "ssc_president",
    label: "SSC President",
    permissions: ["dashboard", "website", "organizations", "operations", "finance", "communications", "reports"],
    description: "SSC-wide management, proposals, and approvals",
  },
  {
    id: "ssc_vp",
    label: "SSC Vice President",
    permissions: ["dashboard", "website", "organizations", "operations", "communications"],
    description: "Operations and organization supervision",
  },
  {
    id: "ssc_secretary",
    label: "SSC Secretary",
    permissions: ["dashboard", "website", "operations", "communications"],
    description: "Records, documents, and meeting minutes",
  },
  {
    id: "ssc_treasurer",
    label: "SSC Treasurer",
    permissions: ["dashboard", "organizations", "finance", "reports"],
    description: "Budget allocation, collections, and financial records",
  },
  {
    id: "ssc_auditor",
    label: "SSC Auditor",
    permissions: ["dashboard", "finance", "reports"],
    description: "Financial monitoring and audit reports",
  },
  {
    id: "ssc_pio",
    label: "SSC PIO",
    permissions: ["dashboard", "website", "communications"],
    description: "News, announcements, gallery, and publications",
  },
  {
    id: "org_adviser",
    label: "Organization Adviser",
    permissions: ["dashboard", "organizations", "operations"],
    description: "Assigned organization monitoring",
  },
  {
    id: "org_president",
    label: "Organization President",
    permissions: ["dashboard", "organizations", "operations"],
    description: "Own organization management and proposals",
  },
  {
    id: "org_officer",
    label: "Organization Officer",
    permissions: ["dashboard", "operations"],
    description: "Assigned organizational responsibilities",
  },
];

export const DEFAULT_SITE_STATE = {
  siteSettings: {
    eyebrow: "AMA Computer College – Lipa Campus • F.O.R.T.I.S.",
    heroTitle: "Supreme Student",
    heroHighlight: "Council",
    slogan: "Sa AMA, Una Ka!",
    heroSubtitle:
      "Federation of Organized Representatives for Transformative Institutional Service — empowering student leaders and serving the AMA Lipa community.",
    academicYear: "Academic Year 2025–2026",
    councilBadge: "F.O.R.T.I.S.",
    contactEmail: "sscfortis@gmail.com",
  },
  aboutContent: {
    history:
      "The Supreme Student Council (SSC–FORTIS) of AMA Computer College – Lipa Campus serves as the highest student governing body, championing student welfare, leadership excellence, and institutional service.",
    mission:
      "To empower students through leadership opportunities, community service, and collaborative initiatives that inspire growth and responsibility.",
    vision:
      "To build a vibrant, inclusive, and student-driven campus community where everyone is encouraged to learn, contribute, and excel.",
    objectives:
      "Promote student rights, foster unity among recognized student organizations, and deliver transformative campus programs.",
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
      pinned: true,
      target: "All Students",
      description:
        "Celebrating innovation and creativity through competitions and booths.",
    },
    {
      id: "ann-2",
      title: "SSC Consultation",
      date: "March 20, 2026",
      category: "SSC News",
      status: "Published",
      pinned: false,
      target: "All Students",
      description: "Open discussion between SSC officers and students.",
    },
  ],
  events: [
    {
      id: "evt-1",
      title: "Local Sportfest",
      date: "To Be Announced",
      venue: "AMA Lipa Campus Grounds",
      organizer: "SSC Health & Sports",
      status: "Upcoming",
      description:
        "A campus-wide sports celebration promoting teamwork, school spirit, and healthy competition among students.",
    },
    {
      id: "evt-2",
      title: "AMA Summit 2026",
      date: "To Be Announced",
      venue: "Main Auditorium",
      organizer: "Supreme Student Council",
      status: "Upcoming",
      description:
        "Flagship leadership summit with keynote speakers and interactive workshops.",
    },
    {
      id: "evt-3",
      title: "Tree Planting Program",
      date: "To Be Announced",
      venue: "Lipa Community Partner Site",
      organizer: "SSC & NSTP",
      status: "Upcoming",
      description:
        "Annual environmental initiative promoting sustainability and community engagement.",
    },
    {
      id: "evt-4",
      title: "MR & MS ECO Global",
      date: "To Be Announced",
      venue: "Campus Activity Center",
      organizer: "SSC Creatives & GAD",
      status: "Upcoming",
      description:
        "Values-driven pageant advocating SDGs, environmental awareness, and youth leadership.",
    },
    {
      id: "evt-5",
      title: "Project ACE",
      date: "Ongoing",
      venue: "SSC Student Hub",
      organizer: "SSC Academic Committee",
      status: "Ongoing",
      description:
        "Assistant Care with Excellence (ACE) is an SSC-led student support initiative focused on academic assistance, peer mentoring, and student welfare.",
    },
    {
      id: "evt-6",
      title: "SSC Printing Services",
      date: "Ongoing",
      venue: "SSC Office",
      organizer: "SSC Business & Finance",
      status: "Ongoing",
      description:
        "Affordable and student-friendly printing services provided by the SSC to support academic and organizational needs.",
    },
    {
      id: "evt-7",
      title: "hAMAgsikan",
      date: "To Be Announced",
      venue: "AMA Lipa Campus",
      organizer: "SSC Creatives & Media",
      status: "Upcoming",
      description:
        "A cultural and arts-centered program celebrating Filipino creativity, music, spoken word, and campus talent.",
    },
  ],
  organizations: [
    {
      id: "org-cba",
      name: "College of Business Administration",
      acronym: "CBA",
      category: "Academic",
      logo: "assets/cba-logo.png",
      adviser: "Faculty Adviser",
      president: "CBA President",
      status: "Active",
      description:
        "Official student organization representing Business Administration and Management students at AMA Lipa.",
    },
    {
      id: "org-eng",
      name: "Engineering Students Society",
      acronym: "ESS",
      category: "Academic",
      logo: "assets/engineering-logo.png",
      adviser: "Engineering Faculty Adviser",
      president: "ESS President",
      status: "Active",
      description:
        "Uniting computer and engineering students through technical workshops, innovation, and academic excellence.",
    },
    {
      id: "org-matrix",
      name: "MATRIX Organization",
      acronym: "MATRIX",
      category: "Technology",
      logo: "assets/ccs-matrix.png",
      adviser: "CCS Faculty Adviser",
      president: "MATRIX President",
      status: "Active",
      description:
        "Premier computing and IT student organization advancing software development, design, and tech competitions.",
    },
    {
      id: "org-iconnect",
      name: "iConnect Organization",
      acronym: "iConnect",
      category: "Technology",
      logo: "assets/ccs-iconnect.png",
      adviser: "CCS Faculty Adviser",
      president: "iConnect President",
      status: "Active",
      description:
        "Connecting IT and computer science learners through networking, collaborative projects, and campus tech events.",
    },
  ],
  projects: [
    {
      id: "prj-1",
      title: "Project ACE (Assistant Care with Excellence)",
      committee: "Academic & Student Welfare",
      schedule: "AY 2025–2026",
      budget: 0,
      progress: 85,
      status: "In Progress",
      objectives:
        "Provide peer mentoring, academic review sessions, and student welfare assistance across all year levels.",
    },
    {
      id: "prj-2",
      title: "SSC Student Printing Services",
      committee: "Finance & Operations",
      schedule: "AY 2025–2026",
      budget: 2500,
      progress: 100,
      status: "Active",
      objectives:
        "Deliver affordable and accessible document printing for AMA Lipa students.",
    },
    {
      id: "prj-3",
      title: "NSTP & Environmental Outreach",
      committee: "Community Service",
      schedule: "AY 2025–2026",
      budget: 5000,
      progress: 70,
      status: "In Progress",
      objectives:
        "Foster civic responsibility and environmental stewardship through tree planting and outreach.",
    },
  ],
  documents: [
    {
      id: "doc-1",
      title: "SSC Constitution & By-Laws (Student Handbook)",
      category: "Constitution & By-Laws",
      fileUrl: "assets/Handbook.pdf",
      updatedAt: "2026-02-01",
      visibility: "Public",
    },
    {
      id: "doc-2",
      title: "Collegiate Academic Calendar – Term 2563",
      category: "Academic Memorandum",
      fileUrl: "files/collegiate-calendar-term2563.pdf",
      updatedAt: "2026-02-15",
      visibility: "Public",
    },
  ],
  gallery: [
    { id: "gal-1", src: "gallery/1.jpg", caption: "Campus Event Highlight 1", album: "Campus Life", visible: true },
    { id: "gal-2", src: "gallery/2.jpg", caption: "Campus Event Highlight 2", album: "Campus Life", visible: true },
    { id: "gal-3", src: "gallery/3.jpg", caption: "Campus Event Highlight 3", album: "Campus Life", visible: true },
    { id: "gal-4", src: "gallery/4.jpg", caption: "Campus Event Highlight 4", album: "Campus Life", visible: true },
  ],
  officers: [
    { id: "off-1", name: "Mr. Tristan Jorge Cuartero", role: "Adviser", photo: "assets/adviser.jpg", type: "Adviser", active: true },
    { id: "off-2", name: "John Mark M. Espiritu", role: "President", photo: "assets/JohnMark.JPG", type: "Officer", active: true },
    { id: "off-3", name: "Regine Suarez Candido", role: "Internal Vice President", photo: "assets/Suarez.JPG", type: "Officer", active: true },
    { id: "off-4", name: "Kathleen Thea D. Recede", role: "External Vice President", photo: "assets/kthea.jpg", type: "Officer", active: true },
    { id: "off-5", name: "Vanessa Mendoza Sangalang", role: "Secretary", photo: "assets/vanessa.jpg", type: "Officer", active: true },
    { id: "off-6", name: "Kathryne Anne Garcia Sapon", role: "Treasurer | Auditor", photo: "assets/Kathsapon.JPG", type: "Officer", active: true },
    { id: "off-7", name: "Nadine G. De Guzman", role: "Board of Director", photo: "assets/nadine.jpg", type: "Officer", active: true },
    { id: "off-8", name: "Marvin Paul Orozco", role: "Board of Director", photo: "assets/marvin.jpg", type: "Officer", active: true },
    { id: "off-9", name: "Benji Alurin Maquiñana", role: "Committee Head – GAD", photo: "assets/benji.jpg", type: "Officer", active: true },
    { id: "off-10", name: "Rodolfo C. Guce III", role: "Committee Head – Health & Sports", photo: "assets/dither.JPG", type: "Officer", active: true },
    { id: "off-11", name: "Charles Lois Neil Tan Viñalon", role: "Committee Head – Tech Ops", photo: "assets/CharlesLois.JPG", type: "Officer", active: true },
    { id: "off-12", name: "Bejay Allen G. Macatangay", role: "Committee Head – Tech Ops", photo: "assets/bejay.jpg", type: "Officer", active: true },
    { id: "off-13", name: "Florencio John B. Fonte III", role: "Graphic Designer / Layout", photo: "assets/fonte.jpg", type: "Officer", active: true },
  ],
  users: [
    {
      id: "usr-1",
      name: "Tristan Jorge Cuartero",
      email: "trstnjorge@gmail.com",
      role: "super_admin",
      organization: "Supreme Student Council",
      status: "Active",
    },
  ],
  // Real student/operational records (empty until submitted or created by admin)
  memberships: [],
  inquiries: [],
  proposals: [],
  financeRecords: [],
  auditLogs: [],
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
      aboutContent: {
        ...DEFAULT_SITE_STATE.aboutContent,
        ...(parsed.aboutContent || {}),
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

export function appendAuditLog(state, { actor = "Admin", action, module }) {
  const entry = {
    id: `AUD-${Date.now().toString().slice(-6)}`,
    timestamp: new Date().toLocaleString(),
    actor,
    module,
    action,
  };
  return {
    ...state,
    auditLogs: [entry, ...(state.auditLogs || [])].slice(0, 100),
  };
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
  yearLevel = "",
  email = "",
  amount = 100,
  method = "GCash",
  gcashName = "",
  gcashNumber = "",
  paymentDateTime = "",
  reference = "",
  proofName = "",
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
        yearLevel,
        email,
        amount,
        method,
        gcashName,
        gcashNumber,
        paymentDateTime,
        reference,
        proofName,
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
