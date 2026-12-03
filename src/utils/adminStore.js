// Shared Admin Store (localStorage-backed for live management & monitoring)

const STORAGE_KEY = "ssc_fortis_admin_state_v1";

export const DEFAULT_ADMIN_STATE = {
  announcements: [
    {
      id: "ann-1",
      title: "Educational Tour 2026",
      date: "March 12, 2026",
      category: "Featured Event",
      status: "Published",
      description:
        "Students will visit PAGASA, BSP Money Museum, Mall of Asia and Enchanted Kingdom.",
    },
    {
      id: "ann-2",
      title: "LinTECH na FEB-Ibig 2.0",
      date: "February 12, 2026",
      category: "SSC News",
      status: "Published",
      description:
        "Celebrating innovation and creativity through competitions and booths.",
    },
    {
      id: "ann-3",
      title: "SSC Consultation",
      date: "March 20, 2026",
      category: "SSC News",
      status: "Scheduled",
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
  memberships: [
    {
      id: "MEM-2026-014",
      studentName: "Alyssa Mae Villanueva",
      studentId: "2023-00412",
      program: "BSIT",
      amount: 100,
      method: "GCash",
      reference: "GC-99481203",
      submittedAt: "2026-03-04 09:42 AM",
      status: "Pending",
    },
    {
      id: "MEM-2026-013",
      studentName: "Marco Paolo Mendoza",
      studentId: "2024-00189",
      program: "BSCS",
      amount: 100,
      method: "GCash",
      reference: "GC-99478821",
      submittedAt: "2026-03-04 08:15 AM",
      status: "Pending",
    },
    {
      id: "MEM-2026-012",
      studentName: "Clarisse Joy Bautista",
      studentId: "2022-00754",
      program: "BSBA",
      amount: 100,
      method: "GCash",
      reference: "GC-99465110",
      submittedAt: "2026-03-03 04:20 PM",
      status: "Approved",
    },
    {
      id: "MEM-2026-011",
      studentName: "Rafael Miguel Santos",
      studentId: "2023-00501",
      program: "BSCpE",
      amount: 100,
      method: "GCash",
      reference: "GC-99451092",
      submittedAt: "2026-03-03 01:05 PM",
      status: "Approved",
    },
    {
      id: "MEM-2026-010",
      studentName: "Tricia Nicole Reyes",
      studentId: "2024-00328",
      program: "BSIT",
      amount: 100,
      method: "GCash",
      reference: "GC-99430918",
      submittedAt: "2026-03-02 03:48 PM",
      status: "Rejected",
    },
  ],
  officers: [
    { id: "off-1", name: "Mr. Tristan Jorge Cuartero", role: "Adviser", type: "Adviser", active: true },
    { id: "off-2", name: "John Mark M. Espiritu", role: "President", type: "Officer", active: true },
    { id: "off-3", name: "Regine Suarez Candido", role: "Internal Vice President", type: "Officer", active: true },
    { id: "off-4", name: "Kathleen Thea D. Recede", role: "External Vice President", type: "Officer", active: true },
    { id: "off-5", name: "Vanessa Mendoza Sangalang", role: "Secretary", type: "Officer", active: true },
    { id: "off-6", name: "Kathryne Anne Garcia Sapon", role: "Treasurer | Auditor", type: "Officer", active: true },
    { id: "off-7", name: "Nadine G. De Guzman", role: "Board of Director", type: "Officer", active: true },
    { id: "off-8", name: "Marvin Paul Orozco", role: "Board of Director", type: "Officer", active: true },
    { id: "off-9", name: "Benji Alurin Maquiñana", role: "Committee Head – GAD", type: "Officer", active: true },
    { id: "off-10", name: "Rodolfo C. Guce III", role: "Committee Head – Health & Sports", type: "Officer", active: true },
    { id: "off-11", name: "Charles Lois Neil Tan Viñalon", role: "Committee Head – Tech Ops", type: "Officer", active: true },
    { id: "off-12", name: "Bejay Allen G. Macatangay", role: "Committee Head – Tech Ops", type: "Officer", active: true },
    { id: "off-13", name: "Florencio John B. Fonte III", role: "Graphic Designer / Layout", type: "Officer", active: true },
  ],
  inquiries: [
    {
      id: "INQ-104",
      sender: "Hannah Patricia Cruz",
      email: "hannah.cruz@ama.edu.ph",
      subject: "Educational Tour 2026 Waiver Form",
      message: "Good day! Where can we submit the signed parent consent form for the March 12 tour?",
      date: "2026-03-04",
      status: "Open",
    },
    {
      id: "INQ-103",
      sender: "Kevin Andrei Lim",
      email: "kevin.lim@ama.edu.ph",
      subject: "SSC Printing Services Turnaround",
      message: "Is same-day printing available for 40 pages before 2:00 PM?",
      date: "2026-03-03",
      status: "Open",
    },
    {
      id: "INQ-102",
      sender: "Bianca Sofia Torres",
      email: "bianca.torres@ama.edu.ph",
      subject: "Project ACE Peer Mentoring",
      message: "Interested in volunteering as a peer mentor for Programming 1.",
      date: "2026-03-01",
      status: "Resolved",
    },
  ],
};

export function loadAdminState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_ADMIN_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_ADMIN_STATE,
      ...parsed,
    };
  } catch {
    return DEFAULT_ADMIN_STATE;
  }
}

export function saveAdminState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error("Failed to save admin state", err);
  }
}

export function resetAdminState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  return DEFAULT_ADMIN_STATE;
}
