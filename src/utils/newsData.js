import { Megaphone, Newspaper, BookOpen } from "lucide-react";
import { FEATURE } from "./newsContent";

/* All news content lives here. To add or edit an article, change the RAW list below.
   publishedAt: "YYYY-MM-DD" once a date is confirmed, or null for "Date pending".
   status: "draft" or "published".
   paragraphs: the article body, one string per paragraph. */

export const TAB_TO_CATEGORY = {
  "All updates": "all",
  "Advisories": "advisory",
  "Press releases": "press-release",
  "Features": "feature",
};

const CATEGORY_LABEL = { advisory: "advisory", "press-release": "press release", feature: "feature" };

const placeholder = (what) => [
  `This is a draft example ${what} created for design review. It does not contain real MMDA announcements or verified information.`,
  "Replace this text with the approved copy before publishing. Include the verified details, the official source, and any attributable statements.",
  "Use plain language and link to the relevant citizen service resources where possible.",
];

export const FEATURE_SLUG = "guide-to-finding-citizen-services";

const RAW = [
  {
    slug: "service-advisory-headline",
    category: "advisory",
    status: "draft",
    icon: Megaphone,
    title: "Service advisory headline",
    summary: "Example summary for a future service advisory. Add the verified scope, effectivity period, and official source when available.",
    linkLabel: "Preview advisory",
    publishedAt: null,
    paragraphs: placeholder("service advisory"),
  },
  {
    slug: "agency-announcement-headline",
    category: "press-release",
    status: "draft",
    icon: Newspaper,
    title: "Agency announcement headline",
    summary: "Example summary for an approved agency announcement. Include attributable statements and verified supporting information.",
    linkLabel: "Preview press release",
    publishedAt: null,
    paragraphs: placeholder("press release"),
  },
  {
    slug: "citizen-information-feature",
    category: "feature",
    status: "draft",
    icon: BookOpen,
    title: "Citizen information feature",
    summary: "Example summary for a public information feature. Use plain language and link to the relevant citizen service resources.",
    linkLabel: "Preview feature",
    publishedAt: null,
    paragraphs: placeholder("feature"),
  },
  {
    // The featured story: shown in the big card and the archive, not in the newsroom cards
    slug: FEATURE_SLUG,
    category: "feature",
    status: "draft",
    icon: BookOpen,
    title: FEATURE.title,
    summary: FEATURE.text,
    linkLabel: FEATURE.cta.label,
    publishedAt: null,
    paragraphs: placeholder("feature story"),
    featured: true,
  },
];

/* ---------- helpers ---------- */

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

function toCard(a) {
  const label = CATEGORY_LABEL[a.category];
  const prefix = a.status === "draft" ? `Draft ${label}` : cap(label);
  const date = a.publishedAt ? fmtDate(a.publishedAt) : "Date pending";
  return {
    slug: a.slug,
    category: a.category,
    icon: a.icon,
    eyebrow: `${prefix} • ${date}`,
    title: a.title,
    text: a.summary,
    link: { label: a.linkLabel, to: `/news/${a.slug}` },
  };
}

// Dated articles first (newest first), undated after, otherwise original order
const sorted = () =>
  RAW.map((a, i) => ({ a, i })).sort((x, y) => {
    if (!x.a.publishedAt !== !y.a.publishedAt) return x.a.publishedAt ? -1 : 1;
    if (x.a.publishedAt && y.a.publishedAt && x.a.publishedAt !== y.a.publishedAt) {
      return x.a.publishedAt < y.a.publishedAt ? 1 : -1;
    }
    return x.i - y.i;
  }).map((o) => o.a);

/* Filter + page the articles.
   scope "feed" = newsroom cards (excludes the featured story); "archive" = everything.
   year: "" (any), "2025", or "undated". */
export function searchArticles({ category = "all", q = "", year = "", scope = "feed", page = 1, pageSize = 3 } = {}) {
  const needle = q.trim().toLowerCase();
  const matches = sorted().filter((a) => {
    if (scope !== "archive" && a.featured) return false;
    if (category !== "all" && a.category !== category) return false;
    if (year === "undated" && a.publishedAt) return false;
    if (year && year !== "undated" && !(a.publishedAt || "").startsWith(year)) return false;
    if (needle && !`${a.title} ${a.summary}`.toLowerCase().includes(needle)) return false;
    return true;
  });
  const totalPages = Math.max(1, Math.ceil(matches.length / pageSize));
  const current = Math.min(Math.max(1, page), totalPages);
  const items = matches.slice((current - 1) * pageSize, current * pageSize).map(toCard);
  return { items, pagination: { page: current, pageSize, total: matches.length, totalPages } };
}

// Years that have articles; "undated" = no date yet
export function getYears() {
  const counts = new Map();
  RAW.forEach((a) => {
    const y = a.publishedAt ? a.publishedAt.slice(0, 4) : "undated";
    counts.set(y, (counts.get(y) || 0) + 1);
  });
  return [...counts.entries()]
    .map(([year, count]) => ({ year, count }))
    .sort((x, y) => (x.year === "undated") - (y.year === "undated") || (x.year < y.year ? 1 : -1));
}

// One article by slug, or null
export function getArticle(slug) {
  const a = RAW.find((r) => r.slug === slug);
  if (!a) return null;
  return {
    ...toCard(a),
    summary: a.summary,
    categoryLabel: cap(CATEGORY_LABEL[a.category]),
    statusLabel: a.status === "draft" ? "Draft" : "Published",
    dateLabel: a.publishedAt ? fmtDate(a.publishedAt) : "Date pending",
    paragraphs: a.paragraphs,
  };
}