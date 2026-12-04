import { Megaphone, Newspaper, BookOpen, FileText, Images } from "lucide-react";

export const CRUMBS = [
  { label: "MMDA Citizen Portal", to: "/" },
  { label: "News & Media" },
];

export const NEWS_TABS = ["All updates", "Advisories", "Press releases", "Features"];

export const FEATURE = {
  cover: {
    tag: "MMDA • NEWS & MEDIA",
    title: "Public information. Clearer connections.",
    caption: "Editable editorial cover • Example only",
  },
  tag: "FEATURED • ARTICLE",
  meta: ["Feature", "Dec. 2026"],
  title: "MMDA Strengthens Traffic Management Initiatives Across Metro Manila",
  text: "The Metropolitan Manila Development Authority continues to strengthen traffic management operations across Metro Manila through improved road monitoring, coordinated traffic enforcement, and public awareness initiatives.",
  cta: { label: "Preview example article", to: "https://pco.gov.ph/other_releases/mmda-lays-down-metro-manila-traffic-intervention-measures-amid-worst-traffic-in-the-world-tag/" },
};

export const ARTICLES = [
  {
    icon: Megaphone,
    eyebrow: "Advisory • Dec 5, 2026",
    title: "Temporary Road Closure Along Selected Metro Manila Roads",
    text: "Motorists are advised to expect temporary road closures along selected routes due to scheduled road maintenance and infrastructure improvement activities.",
    link: { label: "Preview advisory", to: "/news" },
  },
  {
    icon: Newspaper,
    eyebrow: "Draft press release • Date pending",
    title: "Agency announcement headline",
    text: "Example summary for an approved agency announcement. Include attributable statements and verified supporting information.",
    link: { label: "Preview press release", to: "/news" },
  },
  {
    icon: BookOpen,
    eyebrow: "Draft feature • Date pending",
    title: "Citizen information feature",
    text: "Example summary for a public information feature. Use plain language and link to the relevant citizen service resources.",
    link: { label: "Preview feature", to: "/news" },
  },
];

export const MEDIA_DOCS = [
  { icon: FileText, title: "Agency fact sheet", desc: "Draft resource entry • Verified copy to be supplied" },
  { icon: FileText, title: "Brand & identity resources", desc: "Approved logos and usage guidance to be supplied" },
  { icon: Images, title: "Photo & video library", desc: "Example archive entry • Permissions to be confirmed" },
];

export const MEDIA_NOTE = {
  tag: "PRESS INQUIRIES • DRAFT",
  title: "Need information for a story?",
  text: "This area is reserved for approved media inquiry instructions. Add a verified media office contact, request process, and release permissions before publication.",
  note: "No media-specific contact details have been invented for this draft.",
};

export const ARCHIVE_CTA = {
  title: "Looking for an earlier publication?",
  text: "Proposed archive browsing by year, category, and keyword.",
  label: "Browse example archive",
};
