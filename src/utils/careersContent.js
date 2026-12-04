import { Briefcase, Wrench, Users, FileText } from "lucide-react";

export const CRUMBS = [
  { label: "MMDA Citizen Portal", to: "/" },
  { label: "Careers" },
];

export const HERO = {
  tag: "DRAFT CAREERS PAGE",
  title: "Bring your skills to public service",
  text: "A clear starting point for discovering approved opportunities and understanding how to prepare an application. Final recruitment notices will be added after verification.",
  aside: {
    label: "PUBLICATION STATUS",
    title: "Example listings only",
    text: "This mockup does not announce current vacancies or accept applications.",
  },
};

export const ROLE_OPTIONS = ["All role categories", "Administrative support", "Technical services", "Operations support"];

const EYEBROW = "Example category • Not a vacancy";
const LINK_LABEL = "Preview role information";

export const ROLE_CATEGORIES = [
  {
    icon: Briefcase, eyebrow: EYEBROW, linkLabel: LINK_LABEL,
    keywords: "admin clerk records office secretary documents encoder",
    title: "Administrative support",
    text: "Sample listing area for approved administrative roles. Position title, eligibility, office, and closing date will come from an official notice.",
  },
  {
    icon: Wrench, eyebrow: EYEBROW, linkLabel: LINK_LABEL,
    keywords: "engineer technician maintenance it systems drafting inspector",
    title: "Technical services",
    text: "Sample listing area for approved technical roles. Qualifications and documentary requirements are intentionally not specified in this draft.",
  },
  {
    icon: Users, eyebrow: EYEBROW, linkLabel: LINK_LABEL,
    keywords: "traffic enforcer field dispatcher aide sanitation crew",
    title: "Operations support",
    text: "Sample listing area for approved operations roles. Employment terms, assignments, and application instructions require agency approval.",
  },
];

export const APPLICATION_STEPS = [
  { num: "01", title: "Read the official notice", text: "Review the position details, qualifications, deadline, and approved application instructions." },
  { num: "02", title: "Prepare the required files", text: "Use the document checklist in the notice. Check that your information is complete and accurate." },
  { num: "03", title: "Use the approved channel", text: "Submit only through the official route specified in the published recruitment notice." },
  { num: "04", title: "Keep your confirmation", text: "Retain a copy of your submission and follow only verified recruitment communications." },
];

const DL_DIR = "/downloads/careers/";
export const APPLICANT_DOCS = [
  { icon: FileText, title: "Application document checklist", desc: "Draft guide • For HR review",
    file: `${DL_DIR}application-document-checklist.pdf`, fileName: "MMDA-Application-Document-Checklist.pdf" },
  { icon: FileText, title: "Application form reference", desc: "Approved form and source to be added",
    file: `${DL_DIR}application-form.pdf`, fileName: "MMDA-Application-Form.pdf" },
  { icon: FileText, title: "Recruitment privacy information", desc: "Approved privacy notice to be added",
    file: `${DL_DIR}recruitment-privacy-notice.pdf`, fileName: "MMDA-Recruitment-Privacy-Notice.pdf" },
];

const TBD = "Answer to be added after HR review.";
export const APPLICANT_FAQS = [
  { q: "Are these current job openings?", a: "No. All categories shown on this draft page are examples, not current vacancies. Consult approved recruitment notices when the website is published." },
  { q: "Where will application deadlines be shown?", a: TBD },
  { q: "Which documents will I need to prepare?", a: TBD },
  { q: "How will I know which submission channel to use?", a: TBD },
];
