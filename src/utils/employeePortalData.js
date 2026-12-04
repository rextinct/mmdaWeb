/* ------------------------------------------------------------------
   SAMPLE DATA for the signed-in employee portal prototype.
   Everything here is fictional. Replace with real data / an API later.
   ------------------------------------------------------------------ */

/* People who can sign in. (Passwords in front-end code are NOT secure - demo only.) */
export const USERS = [
  {
    id: "EMP-1001", email: "juan.delacruz@mmda.demo", password: "employee123", role: "employee",
    name: "Juan Dela Cruz", position: "Traffic Enforcer II", division: "Traffic Operations",
    phone: "0900 000 0001", emergencyContact: "Maria Dela Cruz - 0900 000 0010", dateHired: "2019-03-11",
    credits: { Vacation: 15, Sick: 15, Emergency: 3 },
  },
  {
    id: "HR-2001", email: "ana.reyes@mmda.demo", password: "hr123456", role: "hr",
    name: "Ana Reyes", position: "Administrative Officer IV", division: "Human Resources",
    phone: "0900 000 0002", emergencyContact: "Pedro Reyes - 0900 000 0020", dateHired: "2015-06-01",
    credits: { Vacation: 15, Sick: 15, Emergency: 3 },
  },
];

export const DEMO_ACCOUNTS = USERS.map((u) => ({
  id: u.id,
  password: u.password,
  label: u.role === "hr" ? "HR officer (can approve leave)" : "Regular employee",
}));

/* Everyone shown in the staff directory (includes the two sign-in users). */
export const STAFF = [
  { id: "EMP-1001", name: "Juan Dela Cruz", position: "Traffic Enforcer II", division: "Traffic Operations", email: "juan.delacruz@mmda.demo", phone: "0900 000 0001" },
  { id: "HR-2001", name: "Ana Reyes", position: "Administrative Officer IV", division: "Human Resources", email: "ana.reyes@mmda.demo", phone: "0900 000 0002" },
  { id: "EMP-1002", name: "Mark Santos", position: "Traffic Operations Supervisor", division: "Traffic Operations", email: "mark.santos@mmda.demo", phone: "0900 000 0003" },
  { id: "EMP-1003", name: "Liza Ramos", position: "Accountant III", division: "Finance", email: "liza.ramos@mmda.demo", phone: "0900 000 0004" },
  { id: "EMP-1004", name: "Paolo Garcia", position: "Systems Administrator", division: "Information Technology", email: "paolo.garcia@mmda.demo", phone: "0900 000 0005" },
  { id: "EMP-1005", name: "Grace Lim", position: "Planning Officer II", division: "Planning and Projects", email: "grace.lim@mmda.demo", phone: "0900 000 0006" },
  { id: "EMP-1006", name: "Ramon Bautista", position: "Engineer III", division: "Flood Control", email: "ramon.bautista@mmda.demo", phone: "0900 000 0007" },
  { id: "EMP-1007", name: "Carla Mendoza", position: "HR Assistant", division: "Human Resources", email: "carla.mendoza@mmda.demo", phone: "0900 000 0008" },
  { id: "EMP-1008", name: "Jose Villanueva", position: "Help Desk Specialist", division: "Information Technology", email: "jose.villanueva@mmda.demo", phone: "0900 000 0009" },
  { id: "EMP-1009", name: "Nina Aquino", position: "Information Officer II", division: "Public Information", email: "nina.aquino@mmda.demo", phone: "0900 000 0010" },
];

export const DIVISIONS = [...new Set(STAFF.map((s) => s.division))].sort();

export const ANNOUNCEMENT_CATEGORIES = ["HR", "Operations", "IT", "Events"];
export const ANNOUNCEMENTS = [
  { id: "a1", category: "HR", date: "2026-12-01", pinned: true, title: "Year-end schedule and holiday work arrangements",
    summary: "Sample notice about office hours and skeleton workforce over the holidays.",
    body: "Sample content. This notice would list the official non-working days, skeleton workforce schedules per division, and who to contact for questions. Replace with the approved memorandum text." },
  { id: "a2", category: "HR", date: "2026-11-28", title: "Reminder: file holiday leave requests early",
    summary: "Leave requests for December should be filed at least five working days ahead.",
    body: "Sample content. Employees planning leave between December 22 and January 2 are reminded to file through the Leave page so approvals can be completed before the break." },
  { id: "a3", category: "IT", date: "2026-11-27", title: "Scheduled system maintenance this weekend",
    summary: "Email and shared drives may be unavailable for a few hours on Saturday night.",
    body: "Sample content. The IT office will apply updates to the email and file servers. Please save your work and sign out before the maintenance window." },
  { id: "a4", category: "Operations", date: "2026-11-25", title: "Metro-wide flood-readiness drill",
    summary: "Participating divisions will run a coordinated readiness drill next week.",
    body: "Sample content. Division heads will receive the assignment sheet. Staff involved should attend the short briefing and confirm their stations with their supervisors." },
  { id: "a5", category: "Events", date: "2026-11-24", title: "Employee year-end gathering: RSVP now open",
    summary: "Confirm your attendance so the organizing team can finalize the venue.",
    body: "Sample content. Details on the date, venue, and program would appear here. Replace with the official invitation." },
  { id: "a6", category: "IT", date: "2026-11-20", title: "New password rules for agency accounts",
    summary: "Passwords must be at least 8 characters and changed every 90 days.",
    body: "Sample content. You can change your password anytime from My Profile. Never share your password, and report suspicious emails to the IT help desk." },
  { id: "a7", category: "HR", date: "2026-11-18", title: "Attendance and timekeeping reminders",
    summary: "Please review the updated guidelines on tardiness, undertime, and DTR submission.",
    body: "Sample content. The updated guidelines are available under Documents & Forms. Replace with the approved memorandum summary." },
];

export const DOC_CATEGORIES = ["Forms", "Policies", "Memoranda", "Guides"];
export const DOCUMENTS = [
  { id: "d1", category: "Forms", type: "DOCX", size: "48 KB", updated: "2026-09-05", title: "Leave Application Form", desc: "Standard form for filing leave." },
  { id: "d2", category: "Forms", type: "PDF", size: "62 KB", updated: "2026-08-14", title: "Request for Certificate of Employment", desc: "For loans, visas, and other requirements." },
  { id: "d3", category: "Forms", type: "DOCX", size: "55 KB", updated: "2026-07-22", title: "Travel Order Request Form", desc: "Official travel authorization." },
  { id: "d4", category: "Policies", type: "PDF", size: "310 KB", updated: "2026-01-10", title: "Employee Code of Conduct", desc: "Standards of conduct and ethics." },
  { id: "d5", category: "Policies", type: "PDF", size: "180 KB", updated: "2026-03-02", title: "Work-from-Home Guidelines", desc: "Eligibility, schedules, and reporting." },
  { id: "d6", category: "Policies", type: "PDF", size: "240 KB", updated: "2026-05-18", title: "Information Security Policy", desc: "Rules for accounts, devices, and data." },
  { id: "d7", category: "Memoranda", type: "PDF", size: "96 KB", updated: "2026-12-01", title: "Memorandum Circular: Year-End Schedule", desc: "Holiday schedule and arrangements." },
  { id: "d8", category: "Memoranda", type: "PDF", size: "88 KB", updated: "2026-11-25", title: "Memorandum: Flood-Readiness Drill", desc: "Assignments and reporting." },
  { id: "d9", category: "Guides", type: "PDF", size: "1.2 MB", updated: "2026-02-09", title: "New Employee Orientation Guide", desc: "Offices, benefits, and first-week checklist." },
  { id: "d10", category: "Guides", type: "PDF", size: "140 KB", updated: "2026-10-03", title: "How to Reset Your Account Password", desc: "Step-by-step self-service guide." },
];

export const LEAVE_TYPES = ["Vacation", "Sick", "Emergency"];

/* Starting leave records. After first load, changes live in the browser's localStorage. */
export const INITIAL_LEAVE = [
  { id: "LV-0001", userId: "EMP-1001", type: "Vacation", from: "2026-10-12", to: "2026-10-14", days: 3, reason: "Family trip", status: "approved", filedOn: "2026-10-01", decidedBy: "Ana Reyes" },
  { id: "LV-0002", userId: "EMP-1001", type: "Vacation", from: "2026-12-22", to: "2026-12-23", days: 2, reason: "Holiday break", status: "pending", filedOn: "2026-11-30" },
  { id: "LV-0003", userId: "EMP-1002", type: "Sick", from: "2026-12-07", to: "2026-12-08", days: 2, reason: "Medical check-up and rest", status: "pending", filedOn: "2026-12-01" },
];

export const TICKET_CATEGORIES = ["Account access", "Email", "Hardware", "Network / Wi-Fi", "Software", "Other"];
export const TICKET_PRIORITIES = ["Low", "Normal", "High"];
export const INITIAL_TICKETS = [
  { id: "IT-0001", userId: "EMP-1001", category: "Email", priority: "Normal", subject: "Cannot open email attachments",
    description: "PDF attachments fail to open on my work computer.", status: "In progress", createdOn: "2026-11-27" },
];
