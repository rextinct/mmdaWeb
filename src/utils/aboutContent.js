import { Eye, Target, TrafficCone, Ship, Files, FileText, ExternalLink } from "lucide-react";

export const CRUMBS = [
  { label: "MMDA Citizen Portal", to: "/" },
  { label: "About MMDA" },
];

export const SECTION_LINKS = [
  { label: "Agency overview", href: "#overview" },
  { label: "Vision & mission", href: "#vision" },
  { label: "Service areas", href: "#services" },
  { label: "Organization & leadership", href: "#organization" },
  { label: "Public documents", href: "#documents" },
];

export const STATEMENTS = [
  {
    icon: Eye,
    eyebrow: "Draft • Approved statement required",
    title: "Our vision",
    text: "Place the agency’s approved vision statement here. Keep the full statement accessible as editable text, with a link to its official source.",
  },
  {
    icon: Target,
    eyebrow: "Draft • Approved statement required",
    title: "Our mission",
    text: "Place the agency’s approved mission statement here. Summarize its public-service commitments using verified wording for the final website.",
  },
];

export const SERVICE_AREAS = [
  {
    icon: TrafficCone,
    title: "Motorist services",
    text: "Find violation verification, fine settlement information, and number coding resources in one place.",
    link: { label: "Services & Resources", to: "/" },
  },
  {
    icon: Ship,
    title: "Commuter resources",
    text: "Discover the Pasig Ferry service entry point and other commuter information featured on the portal.",
    link: { label: "View commuter resources", to: "/" },
  },
  {
    icon: Files,
    title: "Public information",
    text: "Browse forms, clearances, the Citizen’s Charter, and the transparency and FOI section.",
    link: { label: "Explore documents", to: "/" },
  },
];

export const ORG_ROWS = ["Agency leadership", "Offices & service units", "Organizational chart"];

export const ORG_DOCS = [
  { icon: FileText, title: "Agency profile & mandate", desc: "Draft document entry • Official source to be added" },
  { icon: FileText, title: "Organizational chart", desc: "Draft document entry • Approved chart to be added" },
  { icon: FileText, title: "MMDA Citizen’s Charter (2024)", desc: "Reference title retained from Services & Resources" },
  { icon: ExternalLink, title: "Transparency & Freedom of Information", desc: "Proposed link • Verify destination before publication" },
];
