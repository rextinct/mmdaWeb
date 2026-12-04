import { useMemo, useState } from "react";
import StatusStrip from "../components/StatusStrip";
import PageHeader from "../components/PageHeader";
import PillFilter from "../components/PillFilter";
import InfoCard from "../components/InfoCard";
import Pagination from "../components/Pagination";
import { NEWS_TABS } from "../utils/newsContent";
import { searchArticles, getYears, TAB_TO_CATEGORY } from "../utils/newsData";

const CRUMBS = [
  { label: "MMDA Citizen Portal", to: "/" },
  { label: "News & Media", to: "/news" },
  { label: "Archive" },
];
const PAGE_SIZE = 9;

export default function NewsArchive() {
  const [tab, setTab] = useState(NEWS_TABS[0]);
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("");
  const [page, setPage] = useState(1);

  const years = useMemo(() => getYears(), []);
  const { items, pagination } = useMemo(
    () => searchArticles({ category: TAB_TO_CATEGORY[tab] ?? "all", q: query, year, scope: "archive", page, pageSize: PAGE_SIZE }),
    [tab, query, year, page]
  );

  return (
    <>
      <StatusStrip variant="preview" />
      <PageHeader
        crumbs={CRUMBS}
        tag="PUBLIC INFORMATION CENTER"
        title="News archive"
        lead="Browse earlier publications by category, year, and keyword."
      />
      <section className="pg">
        <div className="cw">
          <PillFilter
            tabs={NEWS_TABS}
            placeholder="Search the archive..."
            onTabChange={(t) => { setTab(t); setPage(1); }}
            onSearch={(v) => { setQuery(v); setPage(1); }}
          />
          <div className="mt">
            <select
              className="psearch"
              aria-label="Filter by year"
              value={year}
              onChange={(e) => { setYear(e.target.value); setPage(1); }}
            >
              <option value="">All years</option>
              {years.map((y) => (
                <option key={y.year} value={y.year}>
                  {y.year === "undated" ? "Date pending" : y.year} ({y.count})
                </option>
              ))}
            </select>
          </div>

          {items.length === 0 ? (
            <p className="body mt">No articles match your filters.</p>
          ) : (
            <div className="grid3 mt">
              {items.map((a) => <InfoCard key={a.slug} {...a} />)}
            </div>
          )}
          <Pagination
            summary={`Showing ${items.length} of ${pagination.total} articles • Page ${pagination.page} of ${pagination.totalPages}`}
          />
          {pagination.totalPages > 1 && (
            <div className="pills-l mt">
              <button className="pill" disabled={pagination.page <= 1} onClick={() => setPage((p) => p - 1)}>Previous</button>
              <button className="pill" disabled={pagination.page >= pagination.totalPages} onClick={() => setPage((p) => p + 1)}>Next</button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
