import { useMemo, useState } from "react";
import SectionHeading from "./SectionHeading";
import FilterBar from "./FilterBar";
import InfoCard from "./InfoCard";
import RoleModal from "./RoleModal";
import { ROLE_OPTIONS, ROLE_CATEGORIES } from "../utils/careersContent";

const ALL = ROLE_OPTIONS[0];

export default function OpportunityBoard() {
  // `draft*` is what the visitor is typing; `applied*` is what the list is filtered by (set on Search / Enter).
  const [draftQuery, setDraftQuery] = useState("");
  const [draftCat, setDraftCat] = useState(ALL);
  const [applied, setApplied] = useState({ query: "", cat: ALL });
  const [openRole, setOpenRole] = useState(null);

  const results = useMemo(() => {
    const q = applied.query.trim().toLowerCase();
    return ROLE_CATEGORIES.filter((c) => {
      const inCat = applied.cat === ALL || c.title === applied.cat;
      const inText = !q || `${c.title} ${c.text} ${c.keywords}`.toLowerCase().includes(q);
      return inCat && inText;
    });
  }, [applied]);

  const isFiltered = applied.query.trim() !== "" || applied.cat !== ALL;

  const search = () => setApplied({ query: draftQuery, cat: draftCat });
  const clear = () => {
    setDraftQuery("");
    setDraftCat(ALL);
    setApplied({ query: "", cat: ALL });
  };
  const seeGuide = () => {
    setOpenRole(null);
    window.setTimeout(() => document.getElementById("guide")?.scrollIntoView({ behavior: "smooth" }), 0);
  };

  return (
    <section className="pg" id="opportunities">
      <div className="cw">
        <SectionHeading
          tag="OPPORTUNITY BOARD"
          title="Browse opportunities"
          sub="Sample role categories demonstrate the page layout. No active recruitment notice is represented."
        />
        <FilterBar
          placeholder="Search role or keyword..."
          options={ROLE_OPTIONS}
          buttonLabel="Search examples"
          query={draftQuery}
          onQuery={setDraftQuery}
          category={draftCat}
          onCategory={setDraftCat}
          onSubmit={search}
          onClear={clear}
          showClear={isFiltered || draftQuery !== "" || draftCat !== ALL}
        />
        <p className="tbl-count" role="status" aria-live="polite">
          Showing {results.length} of {ROLE_CATEGORIES.length} example categories
        </p>
        <div className="grid3 mt">
          {results.map((c) => (
            <InfoCard key={c.title} {...c} link={{ label: c.linkLabel, onClick: () => setOpenRole(c) }} />
          ))}
          {results.length === 0 && (
            <div className="empty">
              <b>No example categories match your search</b>
              Try a different keyword or choose “{ALL}”.
              <button type="button" onClick={clear}>Clear search</button>
            </div>
          )}
        </div>
      </div>
      <RoleModal role={openRole} onClose={() => setOpenRole(null)} onSeeGuide={seeGuide} />
    </section>
  );
}
