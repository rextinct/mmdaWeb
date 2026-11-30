import { Files, CalendarDays, ShieldCheck, FileUser, GraduationCap, Monitor, FileText, Megaphone } from "lucide-react";

export const CRUMBS = [
  { label: "MMDA Citizen Portal", to: "/" },
  { label: "Employee Portal" },
];

export const PORTAL = {
  tag: "EMPLOYEE SERVICES",
  title: "Your workplace resources,\nin one place",
  text: "A proposed gateway for approved staff tools and internal information. Final services, access permissions, and account policies must be confirmed by the agency.",
  items: [
    { icon: Files, title: "HR forms & references", desc: "Find approved employee forms and guidance." },
    { icon: CalendarDays, title: "Workplace information", desc: "View internal reminders and schedule notices." },
    { icon: ShieldCheck, title: "Account & access support", desc: "Follow approved support and security guidance." },
  ],
  note: "Preview only • No employee records or live internal systems are connected.",
};

export const SIGN_IN = {
  title: "Employee sign in",
  tag: "STATIC MOCKUP • NOT CONNECTED",
  note: "Example fields only. Do not enter real credentials. Authentication and account recovery are not enabled.",
  idLabel: "Employee ID or agency email",
  idPlaceholder: "Enter your employee account",
  pwLabel: "Password",
  pwPlaceholder: "Enter your password",
  remember: "Remember account",
  forgot: "Forgot password?",
  submit: "Sign in — preview only",
  foot: "Need account access? Approved IT / HR support instructions will appear here. No new contact details are provided in this draft.",
};

const EYEBROW = "Example resource";
export const RESOURCES = [
  {
    icon: FileUser, eyebrow: EYEBROW,
    title: "HR forms & requests",
    text: "Proposed home for approved personnel forms and request guidance. No requests can be submitted from this design.",
    link: { label: "Preview resource section", to: "/employee" },
  },
  {
    icon: GraduationCap, eyebrow: EYEBROW,
    title: "Learning & development",
    text: "Proposed home for approved training references, learning materials, and employee development information.",
    link: { label: "Preview learning section", to: "/employee" },
  },
  {
    icon: Monitor, eyebrow: EYEBROW,
    title: "IT & account support",
    text: "Proposed home for verified support instructions, system guidance, and account security reminders.",
    link: { label: "Preview support section", to: "/employee" },
  },
];

export const STAFF_DOCS = [
  { icon: FileText, title: "Employee handbook reference", desc: "Example document • Approved edition to be added" },
  { icon: FileText, title: "Internal memorandum archive", desc: "Example archive • No live memoranda displayed" },
  { icon: Megaphone, title: "Workplace announcement", desc: "Draft notice • Title and publication date pending" },
];

const TBD = "Answer to be added after agency review.";
export const PORTAL_FAQS = [
  { q: "Can I sign in on this page?", a: "No. This is a static, editable design. The fields and buttons illustrate the proposed layout only; no authentication system is connected." },
  { q: "How will employee accounts be issued?", a: TBD },
  { q: "Where will approved support information appear?", a: TBD },
];
