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
  tag: "FEATURED • DRAFT ARTICLE",
  meta: ["Sample feature", "Publication date to be added"],
  title: "A guide to finding citizen services on the portal",
  text: "Example story summary: introduce readers to service verification, forms, and public resources. Replace this draft with an approved article and verified details before publishing.",
  cta: { label: "Preview example article", to: "/news" },
};

export const ARTICLES = [
  {
    icon: Megaphone,
    eyebrow: "Draft advisory • Date pending",
    title: "Service advisory headline",
    text: "Example summary for a future service advisory. Add the verified scope, effectivity period, and official source when available.",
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
